/* Locket-Generate-Test.js - Forward generateFilteredImage to Cloudflare Worker */
const WORKER_URL = "https://locket-photobooth-worker.td-aheuu.workers.dev/generateFilteredImage";

let reqBody = "{}";
if (typeof $request !== "undefined" && $request && $request.body != null) {
  if (typeof $request.body === "string") {
    reqBody = $request.body;
  } else if (typeof TextDecoder !== "undefined") {
    try {
      reqBody = new TextDecoder("utf-8").decode($request.body);
    } catch (_) {
      reqBody = "{}";
    }
  }
}

const outHeaders = {
  "Content-Type": "application/json",
  "X-Output-Base": "https://us-central1-locket-4252a.cloudfunctions.net/ai-filters",
};
if (typeof $request !== "undefined" && $request && $request.headers) {
  const auth = $request.headers["Authorization"] || $request.headers["authorization"];
  if (auth) outHeaders["Authorization"] = auth;
}

$httpClient.post(
  {
    url: WORKER_URL,
    headers: outHeaders,
    body: reqBody || "{}",
  },
  function (err, resp, data) {
    if (err || !data) {
      $done({
        response: {
          status: 502,
          headers: { "Content-Type": "application/json; charset=utf-8" },
          body: JSON.stringify({ error: String(err || "Empty worker response") }),
        },
      });
      return;
    }
    const statusCode = Number(resp && (resp.status || resp.statusCode)) || 200;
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
  }
);
