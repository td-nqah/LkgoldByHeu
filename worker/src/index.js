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

        // Lưu tạm ảnh kết quả vào Cloudflare Cache (1 giờ) và trả URL về cho Locket
        const id = crypto.randomUUID();
        const imgUrl = `${url.origin}/img/${id}.png`;
        const cache = caches.default;
        const imgResponse = new Response(outBytes, {
          headers: {
            "Content-Type": "image/png",
            "Cache-Control": "public, max-age=3600",
          },
        });
        ctx.waitUntil(cache.put(new Request(imgUrl), imgResponse.clone()));

        return jsonResponse({
          ok: true,
          result: {
            outputUrl: imgUrl,
            output_url: imgUrl,
            url: imgUrl,
            imageUrl: imgUrl,
            image_url: imgUrl,
            data: {
              outputUrl: imgUrl,
              output_url: imgUrl,
              url: imgUrl,
              imageUrl: imgUrl,
              image_url: imgUrl,
            },
            status: 200,
          },
        });
      } catch (err) {
        return jsonResponse({ error: err.message }, 500);
      }
    }

    return jsonResponse({ ok: true, service: "LocketGoldByHeu Filter Worker" });
  },
};
