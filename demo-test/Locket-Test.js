/* Locket-Test.js - RevenueCat Gold VIP Unlock (clean headers + offerings + entitlement mapping) */
(function () {
  const url = (typeof $request !== "undefined" && $request && $request.url)
    ? $request.url
    : (typeof $response !== "undefined" && $response && $response.url ? $response.url : "");

  function cleanRespHeaders(src) {
    const h = Object.assign({}, src || {});
    const drop = new Set([
      "content-encoding",
      "content-length",
      "transfer-encoding",
      "x-revenuecat-etag",
      "etag",
    ]);
    for (const k of Object.keys(h)) {
      if (drop.has(k.toLowerCase())) delete h[k];
    }
    h["Content-Type"] = "application/json; charset=utf-8";
    return h;
  }

  const respHeaders = cleanRespHeaders(typeof $response !== "undefined" && $response ? $response.headers : {});

  if (url.includes("/offerings")) {
    let offObj = {};
    try { offObj = JSON.parse(($response && $response.body) || "{}"); } catch (_) { offObj = {}; }
    offObj.current_offering_id = "default";
    offObj.offerings = [
      {
        description: "Locket Gold VIP",
        identifier: "default",
        packages: [
          {
            identifier: "$rc_annual",
            platform_product_identifier: "locket_3600_1y",
          },
        ],
      },
    ];
    $done({ status: 200, headers: respHeaders, body: JSON.stringify(offObj) });
    return;
  }

  if (url.includes("product_entitlement_mapping")) {
    $done({
      status: 200,
      headers: respHeaders,
      body: JSON.stringify({
        product_entitlement_mapping: {
          locket_3600_1y: { entitlements: ["Gold", "locket_gold"] },
          locket_1600_1y: { entitlements: ["Gold", "locket_gold"] },
        },
      }),
    });
    return;
  }

  let obj = {};
  try {
    obj = JSON.parse(($response && $response.body) || "{}");
  } catch (_) {
    obj = {};
  }
  if (!obj || typeof obj !== "object") obj = {};
  obj.subscriber = obj.subscriber || {};
  obj.subscriber.subscriptions = obj.subscriber.subscriptions || {};
  obj.subscriber.entitlements = obj.subscriber.entitlements || {};

  let appUid = "";
  const m = url.match(/\/subscribers\/([^/?]+)/);
  if (m && m[1]) {
    try { appUid = decodeURIComponent(m[1]); } catch (_) { appUid = m[1]; }
  }

  const purchaseDate = "2024-01-01T00:00:00Z";
  const expiresDate = "2099-12-31T23:59:59Z";

  const locketGoldSub = {
    auto_resume_date: null,
    billing_issues_detected_at: null,
    display_name: "locket_gold_annual",
    expires_date: expiresDate,
    grace_period_expires_date: null,
    is_sandbox: false,
    management_url: "https://apps.apple.com/account/subscriptions",
    original_purchase_date: purchaseDate,
    ownership_type: "PURCHASED",
    period_type: "normal",
    price: { amount: 399000.0, currency: "VND" },
    product_plan_identifier: null,
    purchase_date: purchaseDate,
    refunded_at: null,
    store: "app_store",
    store_transaction_id: "2000001108724193",
    unsubscribe_detected_at: null,
  };

  const locketGoldEnt = {
    expires_date: expiresDate,
    grace_period_expires_date: null,
    is_active: true,
    latest_purchase_date: purchaseDate,
    original_purchase_date: purchaseDate,
    ownership_type: "PURCHASED",
    period_type: "normal",
    product_identifier: "locket_3600_1y",
    product_plan_identifier: null,
    purchase_date: purchaseDate,
    store: "app_store",
    will_renew: true,
  };

  obj.request_date = new Date().toISOString();
  obj.request_date_ms = Date.now();
  if (appUid && !obj.subscriber.original_app_user_id) {
    obj.subscriber.original_app_user_id = appUid;
  }
  obj.subscriber.original_purchase_date = obj.subscriber.original_purchase_date || purchaseDate;
  obj.subscriber.first_seen = obj.subscriber.first_seen || purchaseDate;

  const subKeys = [
    "locket_3600_1y",
    "locket_1600_1y",
    "locket_gold_annual",
    "com.locket.gold.annual",
    "com.locket.gold.yearly",
    "locket_gold_yearly",
    "locket_gold_monthly",
    "Gold",
    "gold",
    "pro",
    "locket_gold",
    "Locket Gold",
    "holiday_effects",
    "camera_filters",
  ];
  subKeys.forEach(function (k) {
    obj.subscriber.subscriptions[k] = locketGoldSub;
  });

  const entKeys = [
    "Gold",
    "gold",
    "locket_gold",
    "locket_gold_annual",
    "Locket Gold",
    "premium",
    "Premium",
    "pro",
    "Pro",
    "holiday_effects",
    "camera_filters",
    "camera_filter",
    "holiday_filter",
    "holidays",
    "effects",
    "filters",
    "filter",
    "ai_filters",
    "ai_filter",
    "photobooth",
    "vip",
  ];
  entKeys.forEach(function (k) {
    obj.subscriber.entitlements[k] = locketGoldEnt;
  });

  $done({
    status: 200,
    headers: respHeaders,
    body: JSON.stringify(obj),
  });
})();
