var body = $response.body;
var obj = JSON.parse(body);

obj = {
  products: [
    {
      product_id: "com.adguard.lifetimePurchase",
      premium_status: "ACTIVE"
    }
  ]
};

$done({ body: JSON.stringify(obj) });
