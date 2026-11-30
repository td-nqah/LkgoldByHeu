// Mock generateFilteredImage via Cloudflare Worker
const WORKER_URL = "https://locket-photobooth-worker.td-aheuu.workers.dev/generateFilteredImage";

$httpClient.post(
  {
    url: WORKER_URL,
    headers: { "Content-Type": "application/json" },
    body: $request.body || "{}",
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
