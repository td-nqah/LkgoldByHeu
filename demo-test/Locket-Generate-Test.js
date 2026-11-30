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

const outHeaders = { "Content-Type": "application/json" };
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
    $done({
      response: {
        status: resp && resp.status ? resp.status : 200,
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          "Access-Control-Allow-Origin": "*",
        },
        body: data,
      },
    });
  }
);
