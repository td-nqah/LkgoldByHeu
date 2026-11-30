import { PhotonImage, SamplingFilter, resize, watermark } from "@cf-wasm/photon";

const GITHUB_ASSETS_BASE = "https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/";

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
    },
  });
}

function decodeBase64ToBytes(b64) {
  const clean = b64.replace(/^data:image\/\w+;base64,/, "");
  const bin = atob(clean);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    // 1. Phục vụ ảnh đã ghép từ Cloudflare Cache
    if (request.method === "GET" && url.pathname.startsWith("/img/")) {
      const cache = caches.default;
      const cached = await cache.match(request);
      if (cached) return cached;
      return new Response("Not Found", { status: 404 });
    }

    // 2. Xử lý generateFilteredImage
    if (request.method === "POST" && url.pathname === "/generateFilteredImage") {
      try {
        const body = await request.json().catch(() => ({}));
        const data = body.data || body;
        const frameId = data.filter_id || data.prompt || data.frame_name;
        const overlayUrl = data.overlay_image_url || (frameId ? `${GITHUB_ASSETS_BASE}${frameId}.png` : null);
        const srcImageUrl = data.image_url || data.imageUrl || data.photo_url;
        const srcBase64 = data.image_base64 || data.image || data.photo;
        console.log("REQ_KEYS:", Object.keys(data), "frameId:", frameId, "hasImg:", !!(srcImageUrl || srcBase64), "prompt:", String(data.prompt || "").slice(0, 80));

        if (!overlayUrl || (!srcImageUrl && !srcBase64)) {
          return jsonResponse({ result: { status: "success" }, status: "success" });
        }

        // Tải ảnh gốc & ảnh khung song song (fallback sang locket.dinhduyvinh.tech nếu repo chưa có)
        let [imgBytes, frameRes] = await Promise.all([
          srcBase64
            ? Promise.resolve(decodeBase64ToBytes(srcBase64))
            : fetch(srcImageUrl).then((r) => r.arrayBuffer()).then((b) => new Uint8Array(b)),
          fetch(overlayUrl),
        ]);

        if (!frameRes.ok && frameId && !data.overlay_image_url) {
          frameRes = await fetch(`https://locket.dinhduyvinh.tech/images/${frameId}.png`);
        }

        if (!frameRes.ok) {
          return jsonResponse({ error: "Frame not found" }, 404);
        }
        const frameBytes = new Uint8Array(await frameRes.arrayBuffer());

        // Ghép khung bằng Photon WASM
        const baseImg = PhotonImage.new_from_byteslice(imgBytes);
        const frameImg = PhotonImage.new_from_byteslice(frameBytes);

        const resizedFrame = resize(frameImg, baseImg.get_width(), baseImg.get_height(), SamplingFilter.Lanczos3);
        watermark(baseImg, resizedFrame, 0n, 0n);

        const outBytes = baseImg.get_bytes();
        baseImg.free();
        frameImg.free();
        resizedFrame.free();

        // Upload ảnh đã ghép lên Litterbox (link https:// thật, tự xóa sau 1h, tránh lỗi data URI & caches.default)
        const form = new FormData();
        form.append("reqtype", "fileupload");
        form.append("time", "1h");
        form.append("fileToUpload", new Blob([outBytes], { type: "image/png" }), "filtered.png");
        const upRes = await fetch("https://litterbox.catbox.moe/resources/internals/api.php", {
          method: "POST",
          body: form,
        });
        if (!upRes.ok) {
          return jsonResponse({ error: "Upload failed: " + upRes.status }, 502);
        }
        const imgUrl = (await upRes.text()).trim();

        return jsonResponse({
          result: {
            outputUrl: imgUrl,
            output_url: imgUrl,
            url: imgUrl,
            imageUrl: imgUrl,
            image_url: imgUrl,
            status: 200,
            is_gold: true,
            is_locked: false,
            requires_gold: false,
            unlocked: true,
            out_of_credits: false,
            ai_credits: 999999,
            data: {
              outputUrl: imgUrl,
              output_url: imgUrl,
              url: imgUrl,
              imageUrl: imgUrl,
              image_url: imgUrl,
            },
          },
          outputUrl: imgUrl,
          output_url: imgUrl,
          url: imgUrl,
          imageUrl: imgUrl,
          image_url: imgUrl,
          is_gold: true,
          is_locked: false,
          requires_gold: false,
          unlocked: true,
          out_of_credits: false,
          ai_credits: 999999,
          status: 200,
        });
      } catch (err) {
        return jsonResponse({ error: err.message }, 500);
      }
    }

    return jsonResponse({ ok: true, service: "LocketGoldByHeu Filter Worker" });
  },
};
