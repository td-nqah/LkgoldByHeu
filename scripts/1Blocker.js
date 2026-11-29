var body = $response.body;
var obj = JSON.parse(body);

obj = {
  request_date: "2022-06-25T07:36:54Z",
  request_date_ms: 1656142614383,
  subscriber: {
    entitlements: {
      premium: {
        expires_date: "2030-11-28T01:01:01Z",
        grace_period_expires_date: null,
        product_identifier: "blocker.ios.subscription.yearly",
        purchase_date: "2022-06-25T07:36:54Z"
      }
    },
    first_seen: "2022-06-25T07:36:54Z",
    original_application_version: "1.0",
    original_purchase_date: "2022-06-25T07:36:54Z",
    other_purchases: {},
    subscriptions: {
      "blocker.ios.subscription.yearly": {
        billing_issues_detected_at: null,
        expires_date: "2030-11-28T01:01:01Z",
        grace_period_expires_date: null,
        is_sandbox: false,
        original_purchase_date: "2022-06-25T07:36:54Z",
        ownership_type: "PURCHASED",
        period_type: "normal",
        purchase_date: "2022-06-25T07:36:54Z",
        store: "app_store",
        unsubscribe_detected_at: null
      }
    }
  }
};

$done({ body: JSON.stringify(obj) });
