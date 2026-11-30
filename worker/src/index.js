import { PhotonImage, SamplingFilter, resize, watermark } from "@cf-wasm/photon";

const GITHUB_ASSETS_BASE = "https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/";

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
    },
  });
}

function decodeBase64ToBytes(b64) {
  const clean = String(b64).replace(/^data:image\/[\w+.-]+;base64,/, "").replace(/\s+/g, "");
  const bin = atob(clean);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

function encodeBytesToBase64(bytes) {
  let bin = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
  }
  return btoa(bin);
}

function pickFirstString(...vals) {
  for (const v of vals) {
    if (typeof v === "string" && v.trim()) return v.trim();
  }
  return "";
}

function extractImageSource(data) {
  const ref0 = Array.isArray(data.reference_images) && data.reference_images.length ? data.reference_images[0] : null;
  const refUrl = ref0 && typeof ref0 === "object" ? pickFirstString(ref0.url, ref0.imageUrl, ref0.image_url) : (typeof ref0 === "string" && ref0.startsWith("http") ? ref0 : "");
  const refB64 = ref0 && typeof ref0 === "object" ? pickFirstString(ref0.base64, ref0.image_base64, ref0.data) : "";

  const srcImageUrl = pickFirstString(
    data.image_url, data.imageUrl, data.photo_url, data.photoUrl,
    data.input_image_url, data.inputImageUrl, data.source_image_url, data.sourceImageUrl,
    data.original_image_url, data.originalImageUrl, data.media_url, data.mediaUrl,
    data.url, refUrl
  );
  const srcBase64 = pickFirstString(
    data.image_base64, data.imageBase64, data.photo_base64, data.photoBase64,
    data.image_data, data.imageData, data.base64, data.image, data.photo, refB64
  );
  return { srcImageUrl, srcBase64 };
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    // 1. Phục vụ ảnh đã ghép từ Cloudflare KV (hỗ trợ cả /img/<key> và /ai-filters/<key>, GET và HEAD)
    let imgPathKey = "";
    if (url.pathname.startsWith("/img/")) {
      imgPathKey = url.pathname.slice(5);
    } else if (url.pathname.startsWith("/ai-filters/")) {
      imgPathKey = url.pathname.slice(12);
    }
    if ((request.method === "GET" || request.method === "HEAD") && imgPathKey) {
      const key = imgPathKey;
      if (!key || !env.PHOTOBOOTH_KV) return new Response("Not Found", { status: 404 });
      const { value, metadata } = await env.PHOTOBOOTH_KV.getWithMetadata(`img:${key}`, { type: "arrayBuffer" });
      ctx.waitUntil(
        env.PHOTOBOOTH_KV.put(
          "debug:lastImg",
          JSON.stringify({
            ts: new Date().toISOString(),
            method: request.method,
            path: url.pathname,
            key,
            found: !!value,
            ua: request.headers.get("User-Agent") || "",
          }),
          { expirationTtl: 3600 }
        )
      );
      if (!value) return new Response("Not Found", { status: 404 });
      return new Response(request.method === "HEAD" ? null : value, {
        status: 200,
        headers: {
          "Content-Type": (metadata && metadata.contentType) || "image/jpeg",
          "Content-Length": String(value.byteLength),
          "Accept-Ranges": "bytes",
          "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
          "Pragma": "no-cache",
          "Expires": "0",
          "ETag": `"${key}"`,
          "Access-Control-Allow-Origin": "*",
        },
      });
    }

    // Endpoint kiểm tra chẩn đoán (chỉ metadata, không chứa ảnh)
    if (request.method === "GET" && url.pathname === "/debug") {
      if (!env.PHOTOBOOTH_KV) return jsonResponse({ error: "No KV" }, 500);
      const [last, lastImg, lastResult, lastError, traces] = await Promise.all([
        env.PHOTOBOOTH_KV.get("debug:last", { type: "json" }),
        env.PHOTOBOOTH_KV.get("debug:lastImg", { type: "json" }),
        env.PHOTOBOOTH_KV.get("debug:lastResult", { type: "json" }),
        env.PHOTOBOOTH_KV.get("debug:lastError", { type: "json" }),
        env.PHOTOBOOTH_KV.get("debug:traces", { type: "json" }),
      ]);
      return jsonResponse({
        last: last || null,
        lastResult: lastResult || null,
        lastImg: lastImg || null,
        lastError: lastError || null,
        traces: traces || [],
      });
    }

    // Endpoint nhận trace chẩn đoán từ script Shadowrocket (chỉ metadata)
    if (request.method === "POST" && url.pathname === "/trace") {
      try {
        const entry = await request.json();
        if (env.PHOTOBOOTH_KV) {
          const prev = (await env.PHOTOBOOTH_KV.get("debug:traces", { type: "json" })) || [];
          const next = [{ ts: new Date().toISOString(), ...entry }, ...prev].slice(0, 10);
          await env.PHOTOBOOTH_KV.put("debug:traces", JSON.stringify(next), { expirationTtl: 3600 });
        }
        return jsonResponse({ ok: true });
      } catch (e) {
        return jsonResponse({ ok: false, error: e.message || String(e) }, 400);
      }
    }

    // 2. Xử lý generateFilteredImage / generateFilteredImageV2 / applyFilter / createFilteredImage
    const FILTER_GEN_PATHS = new Set([
      "/generateFilteredImage",
      "/generateFilteredImageV2",
      "/applyFilter",
      "/generate_filtered_image",
      "/createFilteredImage",
    ]);
    if (request.method === "POST" && FILTER_GEN_PATHS.has(url.pathname)) {
      try {
        const rawText = await request.text();
        let body = {};
        try { body = JSON.parse(rawText || "{}"); } catch (_) { body = {}; }
        const data = (body && typeof body.data === "object" && body.data !== null) ? body.data : body;

        const filterObj = (data.filter && typeof data.filter === "object") ? data.filter : {};
        const frameId = pickFirstString(
          data.filter_id, data.filterId, data.frame_id, data.frameId,
          data.frame_name, data.frameName, data.prompt, data.uid, data.id,
          filterObj.id, filterObj.uid, filterObj.prompt
        );
        const overlayUrl = pickFirstString(
          data.overlay_image_url, data.overlayImageUrl, data.overlayImageURL,
          data.overlay_url, data.overlayUrl, data.frame_url, data.frameUrl,
          filterObj.overlayImageUrl, filterObj.overlayImageURL, filterObj.imageUrl
        ) || (frameId ? `${GITHUB_ASSETS_BASE}${encodeURIComponent(frameId)}.png` : "");

        const { srcImageUrl, srcBase64 } = extractImageSource(data);

        const debugInfo = {
          ts: new Date().toISOString(),
          path: url.pathname,
          topKeys: Object.keys(body || {}),
          dataKeys: Object.keys(data || {}),
          frameId,
          overlayUrl,
          hasSrcUrl: !!srcImageUrl,
          hasSrcBase64: !!srcBase64,
          srcBase64Len: srcBase64 ? srcBase64.length : 0,
        };
        if (env.PHOTOBOOTH_KV) {
          ctx.waitUntil(env.PHOTOBOOTH_KV.put("debug:last", JSON.stringify(debugInfo), { expirationTtl: 3600 }));
        }

        if (!overlayUrl || (!srcImageUrl && !srcBase64)) {
          return jsonResponse({
            error: "Missing overlayUrl or source image",
            debug: debugInfo,
          }, 400);
        }

        const tStart = Date.now();
        // Tải ảnh gốc & ảnh khung song song (cache PNG khung trên edge + timeout an toàn)
        const fetchWithTimeout = (targetUrl, cfOpts) =>
          fetch(targetUrl, { signal: AbortSignal.timeout(15000), ...(cfOpts ? { cf: cfOpts } : {}) });

        let [imgBytes, frameRes] = await Promise.all([
          srcBase64
            ? Promise.resolve(decodeBase64ToBytes(srcBase64))
            : fetchWithTimeout(srcImageUrl).then(async (r) => {
                if (!r.ok) throw new Error(`Source image HTTP ${r.status}`);
                return new Uint8Array(await r.arrayBuffer());
              }),
          fetchWithTimeout(overlayUrl, { cacheEverything: true, cacheTtl: 86400 }),
        ]);

        if (!frameRes.ok && frameId) {
          frameRes = await fetchWithTimeout(
            `https://locket.dinhduyvinh.tech/images/${encodeURIComponent(frameId)}.png`,
            { cacheEverything: true, cacheTtl: 86400 }
          );
        }

        if (!frameRes.ok) {
          return jsonResponse({ error: `Frame not found (${frameRes.status})`, frameId, overlayUrl }, 404);
        }
        const srcByteLen = imgBytes.byteLength;
        let frameBytes = new Uint8Array(await frameRes.arrayBuffer());
        const frameByteLen = frameBytes.byteLength;
        const tFetch = Date.now();

        // Ghép khung bằng Photon WASM (giới hạn kích thước & giải phóng bộ nhớ sớm để tránh 503/OOM trên Worker Free)
        const MAX_DIM = 1080;
        let baseImg = null;
        let frameImg = null;
        let resizedFrame = null;
        let origW = 0;
        let origH = 0;
        let outW = 0;
        let outH = 0;
        let outBytes;
        let ext = "jpg";
        let contentType = "image/jpeg";

        try {
          baseImg = PhotonImage.new_from_byteslice(imgBytes);
          imgBytes = null;
          origW = baseImg.get_width();
          origH = baseImg.get_height();

          if (Math.max(origW, origH) > MAX_DIM) {
            const scale = MAX_DIM / Math.max(origW, origH);
            const nw = Math.max(1, Math.round(origW * scale));
            const nh = Math.max(1, Math.round(origH * scale));
            const shrunk = resize(baseImg, nw, nh, SamplingFilter.Nearest);
            baseImg.free();
            baseImg = shrunk;
          }

          outW = baseImg.get_width();
          outH = baseImg.get_height();

          frameImg = PhotonImage.new_from_byteslice(frameBytes);
          frameBytes = null;

          if (frameImg.get_width() === outW && frameImg.get_height() === outH) {
            resizedFrame = frameImg;
            frameImg = null;
          } else {
            resizedFrame = resize(frameImg, outW, outH, SamplingFilter.Triangle);
            frameImg.free();
            frameImg = null;
          }

          watermark(baseImg, resizedFrame, 0n, 0n);
          resizedFrame.free();
          resizedFrame = null;

          try {
            outBytes = baseImg.get_bytes_jpeg(88);
          } catch (_) {
            outBytes = baseImg.get_bytes();
            ext = "png";
            contentType = "image/png";
          }
        } finally {
          if (resizedFrame) resizedFrame.free();
          if (frameImg) frameImg.free();
          if (baseImg) baseImg.free();
        }
        const tWasm = Date.now();

        // Lưu trực tiếp vào Cloudflare KV (tự xóa sau 1h, không phụ thuộc host ngoài)
        if (!env.PHOTOBOOTH_KV) {
          return jsonResponse({ error: "PHOTOBOOTH_KV binding missing" }, 500);
        }
        const imgKey = `${crypto.randomUUID()}.${ext}`;
        await env.PHOTOBOOTH_KV.put(`img:${imgKey}`, outBytes, {
          expirationTtl: 3600,
          metadata: { contentType },
        });
        const tKv = Date.now();
        const rawBase = (request.headers.get("X-Output-Base") || "").trim().replace(/\/+$/, "");
        const imgUrl = (
          rawBase === "https://us-central1-locket-4252a.cloudfunctions.net/ai-filters" ||
          rawBase === "https://api.locketcamera.com/ai-filters"
        )
          ? `${rawBase}/${imgKey}`
          : `${url.origin}/img/${imgKey}`;
        ctx.waitUntil(
          env.PHOTOBOOTH_KV.put(
            "debug:lastResult",
            JSON.stringify({
              ts: new Date().toISOString(),
              imgKey,
              imgUrl,
              bytes: outBytes.byteLength,
              contentType,
              origW,
              origH,
              outW,
              outH,
              srcByteLen,
              frameByteLen,
              msFetch: tFetch - tStart,
              msWasm: tWasm - tFetch,
              msKv: tKv - tWasm,
              msTotal: tKv - tStart,
            }),
            { expirationTtl: 3600 }
          )
        );

        const urlFields = {
          outputUrl: imgUrl,
          output_url: imgUrl,
          url: imgUrl,
          imageUrl: imgUrl,
          image_url: imgUrl,
          download_url: imgUrl,
          downloadUrl: imgUrl,
          signed_url: imgUrl,
          signedUrl: imgUrl,
          filtered_image_url: imgUrl,
          filteredImageUrl: imgUrl,
          filtered_url: imgUrl,
          filteredUrl: imgUrl,
          generated_image_url: imgUrl,
          generatedImageUrl: imgUrl,
          filter_image_url: imgUrl,
          filterImageUrl: imgUrl,
          result_url: imgUrl,
          resultUrl: imgUrl,
          result_image_url: imgUrl,
          resultImageUrl: imgUrl,
          transformed_image_url: imgUrl,
          transformedImageUrl: imgUrl,
          processed_image_url: imgUrl,
          processedImageUrl: imgUrl,
          processed_url: imgUrl,
          processedUrl: imgUrl,
          output_image_url: imgUrl,
          outputImageUrl: imgUrl,
          media_url: imgUrl,
          mediaUrl: imgUrl,
          photo_url: imgUrl,
          photoUrl: imgUrl,
          file_url: imgUrl,
          fileUrl: imgUrl,
          composite_url: imgUrl,
          compositeUrl: imgUrl,
          final_url: imgUrl,
          finalUrl: imgUrl,
        };
        const outB64 = encodeBytesToBase64(outBytes);
        const unlockFields = {
          status: "success",
          success: true,
          http_status: 200,
          is_gold: true,
          is_locked: false,
          requires_gold: false,
          unlocked: true,
          out_of_credits: false,
          ai_credits: 999999,
          image_base64: outB64,
          imageBase64: outB64,
          filtered_image_base64: outB64,
          filteredImageBase64: outB64,
          image_data: outB64,
          imageData: outB64,
          base64: outB64,
        };

        return new Response(
          JSON.stringify({
            result: {
              ...urlFields,
              ...unlockFields,
              data: {
                ...urlFields,
              },
            },
            ...urlFields,
            ...unlockFields,
          }),
          {
            status: 200,
            headers: {
              "Content-Type": "application/json; charset=utf-8",
              "Access-Control-Allow-Origin": "*",
              "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
              "Pragma": "no-cache",
              "Expires": "0",
            },
          }
        );
      } catch (err) {
        if (env.PHOTOBOOTH_KV) {
          ctx.waitUntil(
            env.PHOTOBOOTH_KV.put(
              "debug:lastError",
              JSON.stringify({ ts: new Date().toISOString(), path: url.pathname, error: err.message || String(err) }),
              { expirationTtl: 3600 }
            )
          );
        }
        return jsonResponse({ error: err.message || String(err) }, 500);
      }
    }

    return jsonResponse({ ok: true, service: "LocketGoldByHeu Filter Worker" });
  },
};
