var url = $request.url;
var obj = JSON.parse($response.body || "{}");

var vipTime = {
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

if (url.indexOf("h5.xiuxiu.meitu.com/v1/vip/subscribe/info.json") !== -1) {
  obj.data = Object.assign(obj.data || {}, vipTime);
} else if (url.indexOf("api.xiuxiu.meitu.com/v1/user/show.json") !== -1) {
  obj.data = obj.data || {};
  obj.data.vip_type = 1;
  obj.data.vip_icon = "https://xximg1.meitudata.com/6948531747980333892.png";
  obj.data.follower_count = 999999;
  obj.data.fan_count = 999999;
} else if (url.indexOf("api.xiuxiu.meitu.com/v1/vip/new_sub_detail.json") !== -1) {
  obj.data = Object.assign(obj.data || {}, vipTime);
} else if (url.indexOf("api-sub.meitu.com/v2/user/vip_info_by_group.json") !== -1) {
  obj.data = Object.assign(obj.data || {}, {
    use_vip: true,
    have_valid_contract: true,
    is_valid_user: 1,
    is_vip: true,
    expire_days: 99999,
    expire_date: "2099-12-31 23:59:59",
    account_type: 1,
    active_sub_type: 2
  });
} else if (url.indexOf("api.xiuxiu.meitu.com/v1/vip/sub_detail.json") !== -1) {
  obj.data = Object.assign(obj.data || {}, vipTime);
} else if (url.indexOf("api.xiuxiu.meitu.com/v1/vip/user_info.json") !== -1) {
  obj.data = Object.assign(obj.data || {}, vipTime);
}

$done({ body: JSON.stringify(obj) });
