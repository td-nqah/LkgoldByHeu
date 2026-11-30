/* Locket-Generate-Test.js - Forward filter generation endpoints to Cloudflare Worker */
const WORKER_ORIGIN = "https://locket-photobooth-worker.td-aheuu.workers.dev";

function decodeBytesFallback(buf) {
  try {
    const view = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
    let out = "";
    const chunk = 0x8000;
    for (let i = 0; i < view.length; i += chunk) {
      out += String.fromCharCode.apply(null, view.subarray(i, i + chunk));
    }
    return decodeURIComponent(escape(out));
  } catch (_) {
    return "{}";
  }
}

let reqBody = "{}";
const rawReqBody = (typeof $request !== "undefined" && $request)
  ? ($request.body != null ? $request.body : $request.bodyBytes)
  : null;
if (rawReqBody != null) {
  if (typeof rawReqBody === "string") {
    reqBody = rawReqBody;
  } else if (typeof TextDecoder !== "undefined") {
    try {
      reqBody = new TextDecoder("utf-8").decode(rawReqBody);
    } catch (_) {
      reqBody = decodeBytesFallback(rawReqBody);
    }
  } else {
    reqBody = decodeBytesFallback(rawReqBody);
  }
}

const reqUrl = (typeof $request !== "undefined" && $request && $request.url) ? $request.url : "";
let targetPath = "/generateFilteredImage";
const pathMatch = reqUrl.match(/^https?:\/\/[^/]+(\/[^?#]*)/);
if (pathMatch && pathMatch[1]) {
  const seg = "/" + pathMatch[1].replace(/^\/+/, "").split("/")[0];
  if (seg && seg !== "/") targetPath = seg;
}

const isLocketApi = /^https?:\/\/api\.locketcamera\.com\b/i.test(reqUrl);
const outputBase = isLocketApi
  ? "https://api.locketcamera.com/ai-filters"
  : "https://us-central1-locket-4252a.cloudfunctions.net/ai-filters";
const outHeaders = {
  "Content-Type": "application/json",
  "X-Output-Base": outputBase,
};
if (typeof $request !== "undefined" && $request && $request.headers) {
  const auth = $request.headers["Authorization"] || $request.headers["authorization"];
  if (auth) outHeaders["Authorization"] = auth;
}

function sendTrace(info, cb) {
  try {
    $httpClient.post(
      {
        url: WORKER_ORIGIN + "/trace",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(info),
      },
      function () { cb(); }
    );
  } catch (_) {
    cb();
  }
}

const reqStartAt = Date.now();
$httpClient.post(
  {
    url: WORKER_ORIGIN + targetPath,
    headers: outHeaders,
    body: reqBody || "{}",
  },
  function (err, resp, data) {
    const elapsedMs = Date.now() - reqStartAt;
    if (err || !data) {
      sendTrace(
        {
          hook: "generate",
          path: targetPath,
          reqHost: isLocketApi ? "api.locketcamera.com" : "cloudfunctions.net",
          ms: elapsedMs,
          err: String(err || "empty"),
          bodyLen: (reqBody || "").length,
        },
        function () {
          $done({
            response: {
              status: 502,
              headers: { "Content-Type": "application/json; charset=utf-8" },
              body: JSON.stringify({ error: String(err || "Empty worker response") }),
            },
          });
        }
      );
      return;
    }
    const statusCode = Number(resp && (resp.status || resp.statusCode)) || 200;
    const reply = function () {
      $done({
        response: {
          status: statusCode,
          headers: {
            "Content-Type": "application/json; charset=utf-8",
            "Access-Control-Allow-Origin": "*",
            "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
          },
          body: data,
        },
      });
    };
    if (statusCode >= 400) {
      sendTrace(
        {
          hook: "generate",
          path: targetPath,
          reqHost: isLocketApi ? "api.locketcamera.com" : "cloudfunctions.net",
          ms: elapsedMs,
          status: statusCode,
          err: String(data).slice(0, 120),
        },
        reply
      );
      return;
    }
    reply();
  }
);
