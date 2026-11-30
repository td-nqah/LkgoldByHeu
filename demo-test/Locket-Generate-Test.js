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
if (typeof $request !== "undefined" && $request && $request.body != null) {
  if (typeof $request.body === "string") {
    reqBody = $request.body;
  } else if (typeof TextDecoder !== "undefined") {
    try {
      reqBody = new TextDecoder("utf-8").decode($request.body);
    } catch (_) {
      reqBody = decodeBytesFallback($request.body);
    }
  } else {
    reqBody = decodeBytesFallback($request.body);
  }
}

const reqUrl = (typeof $request !== "undefined" && $request && $request.url) ? $request.url : "";
let targetPath = "/generateFilteredImage";
const pathMatch = reqUrl.match(/^https?:\/\/[^/]+(\/[^?#]*)/);
if (pathMatch && pathMatch[1]) {
  const seg = "/" + pathMatch[1].replace(/^\/+/, "").split("/")[0];
  if (seg && seg !== "/") targetPath = seg;
}

const outHeaders = {
  "Content-Type": "application/json",
  "X-Output-Base": "https://us-central1-locket-4252a.cloudfunctions.net/ai-filters",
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

$httpClient.post(
  {
    url: WORKER_ORIGIN + targetPath,
    headers: outHeaders,
    body: reqBody || "{}",
  },
  function (err, resp, data) {
    if (err || !data) {
      sendTrace({ hook: "generate", path: targetPath, err: String(err || "empty"), bodyLen: (reqBody || "").length }, function () {
        $done({
          response: {
            status: 502,
            headers: { "Content-Type": "application/json; charset=utf-8" },
            body: JSON.stringify({ error: String(err || "Empty worker response") }),
          },
        });
      });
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
      sendTrace({ hook: "generate", path: targetPath, status: statusCode, err: String(data).slice(0, 200) }, reply);
      return;
    }
    reply();
  }
);
