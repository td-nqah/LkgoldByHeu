// Test schema #1: echo request image_url as {"result":{"outputUrl":"..."}}
var bodyObj = {};
try {
  bodyObj = JSON.parse($request.body || "{}");
} catch (e) {}
var data = bodyObj.data || bodyObj;
var imgUrl = data.image_url || data.imageUrl || data.photo_url || "";

$done({
  response: {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
    },
    body: JSON.stringify({
      result: {
        outputUrl: imgUrl,
      },
    }),
  },
});
