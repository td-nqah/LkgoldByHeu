// Test schema #2: echo request image_url as {"result":{"image_url":"..."}}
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
        image_url: imgUrl,
      },
    }),
  },
});
