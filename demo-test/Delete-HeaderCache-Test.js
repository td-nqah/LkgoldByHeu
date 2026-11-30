/* Delete-HeaderCache-Test.js - Strip cache & ETag headers so RevenueCat & Firebase always return 200 OK */
const headers = Object.assign({}, ($request && $request.headers) || {});
const toDelete = new Set([
  "if-none-match",
  "if-modified-since",
  "x-revenuecat-etag",
  "etag",
  "x-goog-if-none-match",
]);

for (const k of Object.keys(headers)) {
  if (toDelete.has(k.toLowerCase())) {
    delete headers[k];
  }
}

$done({ headers });
