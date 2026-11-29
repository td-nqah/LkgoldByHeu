var body = $response.body;
var obj = JSON.parse(body);

obj = {
  request_date: "2022-11-18T04:00:12Z",
  request_date_ms: 1668744012000,
  subscriber: {
    entitlements: {
      premium: {
        expires_date: "2077-07-07T00:00:00Z",
        grace_period_expires_date: null,
        product_identifier: "spark_5999_1y_1w0",
        purchase_date: "2022-11-18T04:00:12Z"
      }
    },
    first_seen: "2013-08-01T07:00:00Z",
    original_application_version: "1.0",
    original_purchase_date: "2013-08-01T07:00:00Z",
    other_purchases: {},
    subscriptions: {
      spark_5999_1y_1w0: {
        billing_issues_detected_at: null,
        expires_date: "2077-07-07T00:00:00Z",
        grace_period_expires_date: null,
        is_sandbox: false,
        original_purchase_date: "2022-11-18T04:00:12Z",
        ownership_type: "PURCHASED",
        period_type: "normal",
        purchase_date: "2022-11-18T04:00:12Z",
        store: "app_store",
        unsubscribe_detected_at: null
      }
    }
  }
};

$done({ body: JSON.stringify(obj) });
