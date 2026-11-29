const url = $request.url;
const obj = JSON.parse($response.body || "{}");

const vipTime = {
  active_sub_type: 2,
  account_type: 1,
  sub_type_name: "续期",
  is_valid_user: 1,
  expire_days: 99999,
  use_vip: true,
  have_valid_contract: true,
  derive_type_name: "普通会员",
  in_trial_period: false,
  is_vip: true,
  active_sub_order_id: "7069961436604422668",
  active_order_id: "7069961436604422668",
  active_product_id: "com.meitu.mtxx.lifetime",
  expire_date: "2099-12-31 23:59:59",
  sub_biz_type: 1
};

if (/(h5|api)\.xiuxiu\.meitu\.com\/v1\/vip\/(subscribe\/info|new_sub_detail|sub_detail|user_info)\.json/.test(url)) {
  obj.data = Object.assign(obj.data || {}, vipTime);
} else if (url.includes("api.xiuxiu.meitu.com/v1/user/show.json")) {
  obj.data = Object.assign(obj.data || {}, { vip_type: 1, follower_count: 999999, fan_count: 999999 });
} else if (url.includes("api-sub.meitu.com/v2/user/vip_info_by_group.json")) {
  obj.data = Object.assign(obj.data || {}, {
    use_vip: true, have_valid_contract: true, is_valid_user: 1, is_vip: true,
    expire_days: 99999, expire_date: "2099-12-31 23:59:59", account_type: 1, active_sub_type: 2
  });
}

$done({ body: JSON.stringify(obj) });
