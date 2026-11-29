var body = $response.body;
var obj = JSON.parse(body);

obj = {
  status: 0,
  environment: "Production",
  receipt: {
    receipt_type: "Production",
    app_item_id: 1473294632,
    bundle_id: "com.vicman.toonmeapp",
    in_app: [
      {
        quantity: "1",
        product_id: "pro_features_tnmweek_4",
        transaction_id: "1000000000000000",
        original_transaction_id: "1000000000000000",
        purchase_date: "2023-07-17 00:00:00 Etc/GMT",
        purchase_date_ms: "1689552000000",
        purchase_date_pst: "2023-07-16 17:00:00 America/Los_Angeles",
        original_purchase_date: "2023-07-17 00:00:00 Etc/GMT",
        original_purchase_date_ms: "1689552000000",
        original_purchase_date_pst: "2023-07-16 17:00:00 America/Los_Angeles",
        expires_date: "2099-12-31 23:59:59 Etc/GMT",
        expires_date_ms: "4102444799000",
        expires_date_pst: "2099-12-31 15:59:59 America/Los_Angeles",
        is_trial_period: "false",
        is_in_intro_offer_period: "false"
      }
    ]
  },
  latest_receipt_info: [
    {
      quantity: "1",
      product_id: "pro_features_tnmweek_4",
      transaction_id: "1000000000000000",
      original_transaction_id: "1000000000000000",
      purchase_date: "2023-07-17 00:00:00 Etc/GMT",
      purchase_date_ms: "1689552000000",
      purchase_date_pst: "2023-07-16 17:00:00 America/Los_Angeles",
      original_purchase_date: "2023-07-17 00:00:00 Etc/GMT",
      original_purchase_date_ms: "1689552000000",
      original_purchase_date_pst: "2023-07-16 17:00:00 America/Los_Angeles",
      expires_date: "2099-12-31 23:59:59 Etc/GMT",
      expires_date_ms: "4102444799000",
      expires_date_pst: "2099-12-31 15:59:59 America/Los_Angeles",
      is_trial_period: "false",
      is_in_intro_offer_period: "false"
    }
  ],
  pending_renewal_info: [
    {
      auto_renew_product_id: "pro_features_tnmweek_4",
      product_id: "pro_features_tnmweek_4",
      original_transaction_id: "1000000000000000",
      auto_renew_status: "1"
    }
  ]
};

$done({ body: JSON.stringify(obj) });
