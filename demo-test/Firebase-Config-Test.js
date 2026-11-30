var ua = (typeof $request !== "undefined" && $request && $request.headers) ? ($request.headers["User-Agent"] || $request.headers["user-agent"] || "") : "";
var obj = {};
try {
obj = JSON.parse($response.body);
} catch (e) {
obj = {};
}
if (!obj || typeof obj !== "object") {
obj = {};
}
obj.state = "UPDATE";
obj.templateVersion = String(Date.now());
obj.appName = "com.locket.Locket";
obj.entries = obj.entries || {};
obj.entries.cache_ttl_seconds = "0";
obj.entries.client_cache_ttl_sec = "0";
obj.entries.gold_subscription_override = "true";
obj.entries.android_gold_subscription_override = "true";
obj.entries.is_gold = "true";
obj.entries.has_gold = "true";
obj.entries.gold_active = "true";
obj.entries.v2_refresh = "true";
Object.assign(obj.entries, {
feature_gates: JSON.stringify({
app_icon_picker: "enabled",
camera_roll: "enabled",
camera_theme: "enabled",
locket_views: "enabled",
long_captions: "enabled",
longer_video: "enabled",
unlimited_friends: "enabled",
priority_support: "enabled",
profile_badge: "enabled",
profileBadge: "enabled",
remove_ads: "enabled",
video: "enabled",
video_30s: "enabled",
video_60s: "enabled",
custom_widget_frames: "enabled",
streaks: "enabled",
groups: "enabled",
streak_recovery: "enabled",
camera_filter_sheet: "enabled",
camera_filter_button: "enabled",
custom_filters: "enabled",
create_filter: "enabled",
camera_filters: "enabled",
camera_filter: "enabled",
filter: "enabled",
filters: "enabled",
holiday_effects: "enabled",
holiday_filters: "enabled",
holiday_filter: "enabled",
ar_filters: "enabled",
ai_filters: "enabled",
ai_filter: "enabled",
photo_filters: "enabled",
face_filters: "enabled",
profile_cover: "enabled",
profile_cover_photo: "enabled",
profile_customization: "enabled",
camera_roll_video: "enabled",
camera_roll_video_30s: "enabled",
camera_roll_video_upload: "enabled",
longer_video_30s: "enabled",
photo_library_video: "enabled",
can_upload_30s_video: "enabled",
can_record_30s_video: "enabled",
extended_video_30s: "enabled",
camera_styles: "enabled",
cameraStyles: "enabled",
camera_viewfinder_controls: "enabled",
cameraViewfinderControls: "enabled",
cameraTheme: "enabled",
gold_camera_themes: "enabled",
camera_styles_enabled: "enabled"
}),
upsell_features: JSON.stringify({
app_icon_picker: false,
camera_roll: false,
camera_theme: false,
locket_views: false,
remove_ads: false,
custom_widget_frames: false,
filter: false,
filters: false,
camera_filter: false,
camera_filters: false,
holiday_filter: false,
holiday_filters: false,
holiday_effects: false,
ai_filter: false,
ai_filters: false
}),
country_code: "US",
region_code: "US",
is_us_user: "true",
camera_filters_enabled: "true",
camera_filter_enabled: "true",
holiday_filters_enabled: "true",
ai_filters_enabled: "true",
camera_filter_gold_only: "false",
camera_filters_gold_only: "false",
holiday_filters_gold_only: "false",
filter_paywall_enabled: "false",
camera_filter_paywall_enabled: "false",
filter_upsell_enabled: "false",
require_gold_for_filters: "false",
free_filters_enabled: "true",
camera_filter_sheet_selection_enabled: "true",
sheet_filters_selectable: "true",
dismiss_filter_sheet_on_select: "true",
camera_filter_max_count: "50",
max_camera_filters: "50",
paywall_presentation_config: JSON.stringify({
uid: "paywall_testflight",
onboarding: false,
after_sent_moment: false,
after_moment: false,
after_capture: false,
on_foreground: false,
holiday_effects: false,
camera_filters: false,
camera_filter: false,
filters: false,
filter: false,
ai_filter: false,
ai_filters: false,
filtered_image: false,
filtered_images: false,
generate_filtered_image: false,
interval: 2592000,
profile_banner: true
}),
android_subscribe_gold_button_enabled: "false",
profile_badge_visible: "true",
lunar_new_year_app_icon_enabled: "true",
purchases_entitlement: "Gold",
custom_audience_enabled: "true",
camera_filter_fetch_cache_max_age_seconds: "0",
camera_filter_storage_bucket: "gs://locket-filters",
custom_filters_enabled: "true",
camera_filter_sheet_enabled: "true",
show_filter_button: "true",
showFilterButton: "true",
allows_custom_filters: "true",
allowsCustomFilters: "true",
all_filters_free: "true",
unlocked_filters: "true",
can_use_filters: "true",
can_apply_filters: "true",
camera_filter_unlocked: "true",
camera_filters_unlocked: "true",
camera_filter_requires_gold: "false",
camera_filters_requires_gold: "false",
filter_requires_gold: "false",
filters_require_gold: "false",
filtered_image_requires_gold: "false",
filter_selection_enabled: "true",
camera_filter_button_enabled: "true",
camera_filter_v2_enabled: "true",
camera_viewfinder_controls: "true",
camera_viewfinder_shop_button_hidden: "false",
camera_styles_enabled: "true",
camera_styles_premium: "false",
camera_style_upsell: "false",
camera_style_entry: "true",
camera_style_library: "true",
camera_style_gold_badge: "true",
camera_style_tooltip_shown: "true",
camera_style_tooltip_tapped: "true",
attempted_premium_camera_style_capture: "true",
camera_style_cybershot_w80: "true",
camera_style_digicam: "true",
camera_style_ricoh_gr_iii: "true",
camera_style_vhs: "true",
camera_style_quicksnap: "true",
camera_style_funsaver: "true",
camera_style_leica_m6: "true",
camera_style_polaroid_600: "true",
camera_style_instax_mini_12: "true",
camera_style_super_8: "true",
camera_style_lofi: "true",
camera_style_fisheye: "true",
camera_style_laptop: "true",
gold_camera_themes: "true",
gold_camera_themes_profile_menu: "true",
camera_theme_upsell: "false",
opened_camera_theme_sheet: "true",
camera_volume_button_enabled: "true",
camera_quality_mbps: "0.7",
camera_roll_quality_mbps: "0.7",
feature_gates_override: JSON.stringify({ camera_styles: true, cameraStyles: true, camera_viewfinder_controls: true, cameraViewfinderControls: true, camera_theme: true, cameraTheme: true, gold_camera_themes: true, live_photos: true, longer_video: true, longer_video_30s: true, camera_filters: true, camera_filter_sheet: true, custom_filters: true }),
paywall_config: "{\"uid\": \"v4_vietnam_yearly\", \"title\": {\"en\": \"Locket Gold\", \"vi\": \"Locket Gold\"}, \"subtitle\": {\"en\": \"Members have so much\\nmore fun on Locket!\", \"vi\": \"Các thành viên có thể làm nhiều\\nđiều thật vui nhộn trên Locket\"}, \"primary_button_title\": {\"en\": \"Upgrade your Locket\", \"vi\": \"Nâng cấp Locket của bạn\"}, \"primary_button_icon\": \"lock.open.fill\", \"dismiss_button_title\": {\"en\": \"No thanks!\", \"vi\": \"Không, cảm ơn!\"}, \"fade_in_animation\": false, \"button_container_style\": \"fade\", \"subscribe_sheet_title\": {\"en\": \"Subscribe to\\nLocket Gold\", \"vi\": \"Đăng ký gói\\nLocket Gold\"}, \"subscribe_button_title\": {\"en\": \"Subscribe\", \"vi\": \"Đăng ký gói\"}, \"coming_soon_title\": {\"en\": \"Coming soon!\", \"vi\": \"Sắp có!\"}, \"coming_soon_subtitle\": {\"en\": \"You haven't been charged, but you’ll be the first to know once it’s ready.\", \"vi\": \"Bạn chưa bị trừ tiền, nhưng bạn sẽ được thông báo đầu tiên sau khi mọi thứ đã sẵn sàng.\"}, \"compact_profile_banner_title\": {\"en\": \"Get Locket Gold\", \"vi\": \"Thử Locket Gold\"}, \"profile_banner_title\": {\"en\": \"Locket Gold\", \"vi\": \"Locket Gold\"}, \"profile_banner_subtitle\": {\"en\": \"Unlock the best of Locket\", \"vi\": \"Mở khóa các tính năng tốt nhất của Locket\"}, \"completed_title\": {\"en\": \"Welcome to Locket Gold!\", \"vi\": \"Welcome to Locket Gold!\"}, \"completed_subtitle\": {\"en\": \"Chúc bạn có trải nghiệm vui vẻ 💕\", \"vi\": \"Chúc bạn có trải nghiệm vui vẻ 💕\"}, \"completed_button_title\": {\"en\": \"Xong\", \"vi\": \"Xong\"}, \"early_access_title\": {\"en\": \"Early access!\", \"vi\": \"Truy cập sớm!\"}, \"primary_features\": [{\"emoji\": \"🚫\", \"title\": {\"en\": \"Remove ads\", \"vi\": \"Không có quảng cáo!\"}, \"subtitle\": {\"en\": \"Never see an ad in History!\", \"vi\": \"Không bao giờ nhìn thấy một quảng cáo nào nữa\"}}, {\"emoji\": \"🎥\", \"title\": {\"en\": \"Video Lockets\", \"vi\": \"Video Lockets\"}, \"subtitle\": {\"en\": \"Record short video clips!\", \"vi\": \"Ghi lại các video clip ngắn!\"}, \"early_access\": true}, {\"emoji\": \"👀\", \"title\": {\"en\": \"Locket views\", \"vi\": \"Lượt xem Locket\"}, \"subtitle\": {\"en\": \"See who's opened your Lockets\", \"vi\": \"Xem những người đã mở Locket của bạn\"}}, {\"emoji\": \"🏞️\", \"title\": {\"en\": \"Upload from camera roll\", \"vi\": \"Tải lên từ cuộn camera\"}, \"subtitle\": {\"en\": \"Share memories from your library\", \"vi\": \"Chia sẻ các kỷ niệm từ thư viện của bạn\"}}, {\"emoji\": \"❤️‍🔥\", \"title\": {\"en\": \"Unlimited friends\", \"vi\": \"Thêm bạn bè tùy ý\"}, \"subtitle\": {\"en\": \"Add as many friends as you’d like!\", \"vi\": \"Thêm bao nhiêu bạn bè tùy ý!\"}, \"early_access\": true}, {\"emoji\": \"💛\", \"title\": {\"en\": \"Custom app icon\", \"vi\": \"Biểu tượng ứng dụng tùy chỉnh\"}, \"subtitle\": {\"en\": \"Decorate your Home Screen\", \"vi\": \"Trang trí Màn hình chính của bạn\"}}, {\"emoji\": \"💬\", \"title\": {\"en\": \"Send longer captions\", \"vi\": \"Gửi phụ đề dài hơn\"}, \"subtitle\": {\"en\": \"Type even more on your photos!\", \"vi\": \"Điền nhiều nội dung hơn nữa trên các ảnh của bạn!\"}}], \"secondary_features\": [{\"emoji\": \"🆕\", \"title\": {\"en\": \"Early product updates\", \"vi\": \"Truy cập tính năng mới sớm hơn\"}}, {\"emoji\": \"🎁\", \"title\": {\"en\": \"Monthly feature drops\", \"vi\": \"Phát hành tính năng mới hằng tháng\"}}, {\"emoji\": \"🏅\", \"title\": {\"en\": \"Membership badge\", \"vi\": \"Huy hiệu thành viên\"}}], \"offering_kind\": \"prod\", \"plans\": [{\"title\": {\"en\": \"1 Year\", \"vi\": \"1 năm\"}, \"package\": \"locket_1600_1y\"}, {\"title\": {\"en\": \"1 Month\", \"vi\": \"1 tháng\"}, \"package\": \"locket_199_1m\"}]}"
});
Object.assign(obj.entries, {
history_ads_mode: "off",
history_ads_prefetch_count: "0",
history_ads_prefetch_immediate: "false",
history_ads_prefetch_reroute: "false",
history_ads_dynamic_insertion: "false",
history_ads_refresh_prefetch_on_foreground: "false",
history_ads_floor_price: "0",
history_ads_floor_price_att: "0",
history_ad_log_displayed_on_background: "false",
history_ads_debug_menu: "false",
sentry_sample_rate: "0",
sentry_network_tracing: "false",
sentry_performance_tracking: "false",
sentry_trace_sample_rate: "0",
sentry_profiles_sample_rate: "0"
});
var MY_VIDEO_DURATION = 60.0;
var MAX_DURATION = MY_VIDEO_DURATION;
var QUALITY_MBPS = 0.6;
var durationStr = MY_VIDEO_DURATION.toString();
var MAX_SIZE_BYTES = 104857600; // 100MB
var cameraConfig = {
gold_max_duration: MY_VIDEO_DURATION,
goldMaxDuration: MY_VIDEO_DURATION,
max_duration: MY_VIDEO_DURATION,
maxDuration: MY_VIDEO_DURATION,
ultra_wide: true,
ultraWide: true,
volume_button: true,
volumeButton: true,
flash_button: true,
telephoto: true,
srgb: true,
lanczos: true,
quality_mbps: 0.6,
qualityMbps: 0.6
};
var cameraRollConfig = {
gold_max_duration: MY_VIDEO_DURATION,
goldMaxDuration: MY_VIDEO_DURATION,
video_max_duration: MY_VIDEO_DURATION,
videoMaxDuration: MY_VIDEO_DURATION,
max_duration: MY_VIDEO_DURATION,
maxDuration: MY_VIDEO_DURATION,
trim_max_duration: MY_VIDEO_DURATION,
trimMaxDuration: MY_VIDEO_DURATION,
camera_roll_max_duration: MY_VIDEO_DURATION,
camera_roll_video_max_duration: MY_VIDEO_DURATION,
max_file_size: MAX_SIZE_BYTES,
max_upload_bytes: MAX_SIZE_BYTES,
max_size_bytes: MAX_SIZE_BYTES,
quality_mbps: 0.6,
qualityMbps: 0.6,
flash_button: true
};
obj.entries.camera = JSON.stringify(cameraConfig);
obj.entries.camera_roll = JSON.stringify(cameraRollConfig);
obj.entries.camera_config = JSON.stringify(cameraConfig);
Object.assign(obj.entries, {
live_photos: JSON.stringify({
capture: true,
video: true,
viewing: true,
catch_up: true,
widget_looping_mode: "never"
}),
camera_filter_config: JSON.stringify({"allows_custom_filters":true,"allowsCustomFilters":true,"show_filter_button":true,"showFilterButton":true,"reference_image_attachment_enabled":true,"referenceImageAttachmentEnabled":true,"sheet_enabled":true,"sheetEnabled":true,"open_sheet_immediately":true,"openSheetImmediately":true,"sheet_filters":[{"title":{"en":"Photobooth 4 Ô 📸","vi":"Photobooth 4 Ô 📸"},"filter_ids":["pb_cortis_4cut","pb_cortis_v1","pb_cortis_v2","pb_denim_ripped_2x2","pb_holo_4cut","pb_meo_dang_yeu_4cut","pb_photobooth_hello_kitty","pb_ripped_paper_4cut","pb_scrapbook_ripped_4cut","pb_shinchan_4cut","pb_supperman_4cut","photobooth_4cut","photobooth_cute"]},{"title":{"en":"Khung Viền & Nhân Vật 🎀","vi":"Khung Viền & Nhân Vật 🎀"},"filter_ids":["1-WUpuku-NFzo-MMY6-JQMi-TKJX3-CD4alj-TTi-NTL2an-LVTzaj6-Ng-MPtx64-V7u-GDf-M9-S9-Hur","2a-Obo-R5x-JOh-Wr9a-VXI9q-Pe2-LJXTgr3el-Ar-Vlarj-M-1","2a-Obo-R9r-Jm-Snkzsux2vxzo2m-VOy-EVM5-TFU01-V4r2","2a-Obo-R9r-Jmf0-IWio-Ucl-NWd-Ez1m-EGMBi-WW8-Hn-Xc24","2a-Obo-R9r-Jmq1r-PJKvy-N3j-LZt-Hc-Hdg9-Mq-Bcs9-Xsci","2a-Obo-R9r-Jn3-Wg3-Dk5-P2m7-IMegj7-Qq-Bar0z-Ow-TNVg","2a-Obo-RA5-NBRA63k-AZT8x-Nt5pvgjsd-Lxuw-Ga-OQCq8","2a-Obo-RA5-NBT0-Qfzz-EEDw3j-Jk-X3-Sxr-DH5wb0pxpq4","2a-Obo-RA5-NBd-Mdaa472y-Mui-Ickpq-BGa-JFgz-U7-MUoi","2a-Obo-RA5-NBd-Mdaa472y-Mui-OS6-Iwyv-SH9-SEDNJCCm","2a-Obo-RA5-NBhien68z5z-Zc8-BIa8ze0vp-Lw5-X92f-BI","2a-Obo-RB6b1l-JJ7q-PDQF6t-Qo7-Erft-ZLm-Fi-Bcpkt-UW-1","2a-Obo-RBd-Wuz-KPe-KPl-T4-Boec3-B6tc4-QAMTg-YUPd2-G","2a-Obo-RBd-Wuz5oig8k-Dp2kd-P6-T5k7o7-Du0tg-UQHTc","2a-Obo-RCy9xht-EP7-Mq4m-OYa-Lv-PMEML0-GZi-Ef5-Qeh-M","3ce9ab73-5c96-4b78-b9a1-b0117a68a33d","Cristiano-Ronaldo-1","DORAEMON-1","HONGNHU","MIU-BABIE-2","Shin-chan-1","Tom-And-jerry-1","a2c7d720-f81f-4b0b-ab64-c59f99f967ed","anh-7-red-madrid-1","ben-10-1","frame_ba_khi","hello-kitty-sieeu-cute-1","hom_nay_an_gi","ig","khung-ins","khung_anh_o_kitty_v_sao","khung_doraemon_shinchan_kitty","khung_hello_kitty_h_ng_pastel","khung_hello_kitty_pastel_ng_t_ng_o","khung_kh_ng_gian_xanh_pastel","khung_nh_hoa_pastel_vi_n_xanh_m_nh","khung_nh_n_pastel_vi_n_ren","khung_nh_pastel_vi_n_s_h_i_c_u","khung_nh_shin_chan_vi_n_m_nh","khung_nh_vu_ng_m_ng_nh_n_b_c","khung_vu_ng_ng_i_sao_h_ng_pastel","khung_xanh_v_tay_sao_v_ng","kitty-1","melody-1","pb_ech_xanh","pb_galaxy","pb_single_denim_ripped","pb_single_film_nostalgia","pb_single_y2k_silver_holo","pb_strawberry","pb_trung_bac_thao","pb_vien_hello_kitty","pb_vintage","realmadrid-1","sao-b-ng-1","th-ch-lofi-chill","transparent-frame-final"]},{"title":{"en":"Sticker & Trend ✨","vi":"Sticker & Trend ✨"},"filter_ids":["stk_gojo_satoru","stk_jollibee","stk_mu_ngu_khoc","stk_nak_ve_than","stk_shopee_food","stk_tai_tho"]},{"title":{"en":"Goofy","vi":"Goofy"},"filter_ids":["okay_wig","influencer","looks_maxxing","toothless","bye_brows"]},{"title":{"en":"Cute","vi":"Cute"},"filter_ids":["cutesy","sticker_face","flower_crown","love_bug"]}],"sheetFilters":[{"title":{"en":"Photobooth 4 Ô 📸","vi":"Photobooth 4 Ô 📸"},"filter_ids":["pb_cortis_4cut","pb_cortis_v1","pb_cortis_v2","pb_denim_ripped_2x2","pb_holo_4cut","pb_meo_dang_yeu_4cut","pb_photobooth_hello_kitty","pb_ripped_paper_4cut","pb_scrapbook_ripped_4cut","pb_shinchan_4cut","pb_supperman_4cut","photobooth_4cut","photobooth_cute"]},{"title":{"en":"Khung Viền & Nhân Vật 🎀","vi":"Khung Viền & Nhân Vật 🎀"},"filter_ids":["1-WUpuku-NFzo-MMY6-JQMi-TKJX3-CD4alj-TTi-NTL2an-LVTzaj6-Ng-MPtx64-V7u-GDf-M9-S9-Hur","2a-Obo-R5x-JOh-Wr9a-VXI9q-Pe2-LJXTgr3el-Ar-Vlarj-M-1","2a-Obo-R9r-Jm-Snkzsux2vxzo2m-VOy-EVM5-TFU01-V4r2","2a-Obo-R9r-Jmf0-IWio-Ucl-NWd-Ez1m-EGMBi-WW8-Hn-Xc24","2a-Obo-R9r-Jmq1r-PJKvy-N3j-LZt-Hc-Hdg9-Mq-Bcs9-Xsci","2a-Obo-R9r-Jn3-Wg3-Dk5-P2m7-IMegj7-Qq-Bar0z-Ow-TNVg","2a-Obo-RA5-NBRA63k-AZT8x-Nt5pvgjsd-Lxuw-Ga-OQCq8","2a-Obo-RA5-NBT0-Qfzz-EEDw3j-Jk-X3-Sxr-DH5wb0pxpq4","2a-Obo-RA5-NBd-Mdaa472y-Mui-Ickpq-BGa-JFgz-U7-MUoi","2a-Obo-RA5-NBd-Mdaa472y-Mui-OS6-Iwyv-SH9-SEDNJCCm","2a-Obo-RA5-NBhien68z5z-Zc8-BIa8ze0vp-Lw5-X92f-BI","2a-Obo-RB6b1l-JJ7q-PDQF6t-Qo7-Erft-ZLm-Fi-Bcpkt-UW-1","2a-Obo-RBd-Wuz-KPe-KPl-T4-Boec3-B6tc4-QAMTg-YUPd2-G","2a-Obo-RBd-Wuz5oig8k-Dp2kd-P6-T5k7o7-Du0tg-UQHTc","2a-Obo-RCy9xht-EP7-Mq4m-OYa-Lv-PMEML0-GZi-Ef5-Qeh-M","3ce9ab73-5c96-4b78-b9a1-b0117a68a33d","Cristiano-Ronaldo-1","DORAEMON-1","HONGNHU","MIU-BABIE-2","Shin-chan-1","Tom-And-jerry-1","a2c7d720-f81f-4b0b-ab64-c59f99f967ed","anh-7-red-madrid-1","ben-10-1","frame_ba_khi","hello-kitty-sieeu-cute-1","hom_nay_an_gi","ig","khung-ins","khung_anh_o_kitty_v_sao","khung_doraemon_shinchan_kitty","khung_hello_kitty_h_ng_pastel","khung_hello_kitty_pastel_ng_t_ng_o","khung_kh_ng_gian_xanh_pastel","khung_nh_hoa_pastel_vi_n_xanh_m_nh","khung_nh_n_pastel_vi_n_ren","khung_nh_pastel_vi_n_s_h_i_c_u","khung_nh_shin_chan_vi_n_m_nh","khung_nh_vu_ng_m_ng_nh_n_b_c","khung_vu_ng_ng_i_sao_h_ng_pastel","khung_xanh_v_tay_sao_v_ng","kitty-1","melody-1","pb_ech_xanh","pb_galaxy","pb_single_denim_ripped","pb_single_film_nostalgia","pb_single_y2k_silver_holo","pb_strawberry","pb_trung_bac_thao","pb_vien_hello_kitty","pb_vintage","realmadrid-1","sao-b-ng-1","th-ch-lofi-chill","transparent-frame-final"]},{"title":{"en":"Sticker & Trend ✨","vi":"Sticker & Trend ✨"},"filter_ids":["stk_gojo_satoru","stk_jollibee","stk_mu_ngu_khoc","stk_nak_ve_than","stk_shopee_food","stk_tai_tho"]},{"title":{"en":"Goofy","vi":"Goofy"},"filter_ids":["okay_wig","influencer","looks_maxxing","toothless","bye_brows"]},{"title":{"en":"Cute","vi":"Cute"},"filter_ids":["cutesy","sticker_face","flower_crown","love_bug"]}],"picker_filters":["pb_cortis_4cut","pb_cortis_v1","pb_cortis_v2","pb_denim_ripped_2x2","pb_holo_4cut","pb_meo_dang_yeu_4cut","pb_photobooth_hello_kitty","pb_ripped_paper_4cut","pb_scrapbook_ripped_4cut","pb_shinchan_4cut","pb_supperman_4cut","photobooth_4cut","photobooth_cute","1-WUpuku-NFzo-MMY6-JQMi-TKJX3-CD4alj-TTi-NTL2an-LVTzaj6-Ng-MPtx64-V7u-GDf-M9-S9-Hur","2a-Obo-R5x-JOh-Wr9a-VXI9q-Pe2-LJXTgr3el-Ar-Vlarj-M-1","2a-Obo-R9r-Jm-Snkzsux2vxzo2m-VOy-EVM5-TFU01-V4r2","2a-Obo-R9r-Jmf0-IWio-Ucl-NWd-Ez1m-EGMBi-WW8-Hn-Xc24","2a-Obo-R9r-Jmq1r-PJKvy-N3j-LZt-Hc-Hdg9-Mq-Bcs9-Xsci","2a-Obo-R9r-Jn3-Wg3-Dk5-P2m7-IMegj7-Qq-Bar0z-Ow-TNVg","2a-Obo-RA5-NBRA63k-AZT8x-Nt5pvgjsd-Lxuw-Ga-OQCq8","2a-Obo-RA5-NBT0-Qfzz-EEDw3j-Jk-X3-Sxr-DH5wb0pxpq4","2a-Obo-RA5-NBd-Mdaa472y-Mui-Ickpq-BGa-JFgz-U7-MUoi","2a-Obo-RA5-NBd-Mdaa472y-Mui-OS6-Iwyv-SH9-SEDNJCCm","2a-Obo-RA5-NBhien68z5z-Zc8-BIa8ze0vp-Lw5-X92f-BI","2a-Obo-RB6b1l-JJ7q-PDQF6t-Qo7-Erft-ZLm-Fi-Bcpkt-UW-1","2a-Obo-RBd-Wuz-KPe-KPl-T4-Boec3-B6tc4-QAMTg-YUPd2-G","2a-Obo-RBd-Wuz5oig8k-Dp2kd-P6-T5k7o7-Du0tg-UQHTc","2a-Obo-RCy9xht-EP7-Mq4m-OYa-Lv-PMEML0-GZi-Ef5-Qeh-M","3ce9ab73-5c96-4b78-b9a1-b0117a68a33d","Cristiano-Ronaldo-1","DORAEMON-1","HONGNHU","MIU-BABIE-2","Shin-chan-1","Tom-And-jerry-1","a2c7d720-f81f-4b0b-ab64-c59f99f967ed","anh-7-red-madrid-1","ben-10-1","frame_ba_khi","hello-kitty-sieeu-cute-1","hom_nay_an_gi","ig","khung-ins","khung_anh_o_kitty_v_sao","khung_doraemon_shinchan_kitty","khung_hello_kitty_h_ng_pastel","khung_hello_kitty_pastel_ng_t_ng_o","khung_kh_ng_gian_xanh_pastel","khung_nh_hoa_pastel_vi_n_xanh_m_nh","khung_nh_n_pastel_vi_n_ren","khung_nh_pastel_vi_n_s_h_i_c_u","khung_nh_shin_chan_vi_n_m_nh","khung_nh_vu_ng_m_ng_nh_n_b_c","khung_vu_ng_ng_i_sao_h_ng_pastel","khung_xanh_v_tay_sao_v_ng","kitty-1","melody-1","pb_ech_xanh","pb_galaxy","pb_single_denim_ripped","pb_single_film_nostalgia","pb_single_y2k_silver_holo","pb_strawberry","pb_trung_bac_thao","pb_vien_hello_kitty","pb_vintage","realmadrid-1","sao-b-ng-1","th-ch-lofi-chill","transparent-frame-final","stk_gojo_satoru","stk_jollibee","stk_mu_ngu_khoc","stk_nak_ve_than","stk_shopee_food","stk_tai_tho","okay_wig","influencer","looks_maxxing","toothless","bye_brows","cutesy","sticker_face","flower_crown","love_bug"],"pickerFilters":["pb_cortis_4cut","pb_cortis_v1","pb_cortis_v2","pb_denim_ripped_2x2","pb_holo_4cut","pb_meo_dang_yeu_4cut","pb_photobooth_hello_kitty","pb_ripped_paper_4cut","pb_scrapbook_ripped_4cut","pb_shinchan_4cut","pb_supperman_4cut","photobooth_4cut","photobooth_cute","1-WUpuku-NFzo-MMY6-JQMi-TKJX3-CD4alj-TTi-NTL2an-LVTzaj6-Ng-MPtx64-V7u-GDf-M9-S9-Hur","2a-Obo-R5x-JOh-Wr9a-VXI9q-Pe2-LJXTgr3el-Ar-Vlarj-M-1","2a-Obo-R9r-Jm-Snkzsux2vxzo2m-VOy-EVM5-TFU01-V4r2","2a-Obo-R9r-Jmf0-IWio-Ucl-NWd-Ez1m-EGMBi-WW8-Hn-Xc24","2a-Obo-R9r-Jmq1r-PJKvy-N3j-LZt-Hc-Hdg9-Mq-Bcs9-Xsci","2a-Obo-R9r-Jn3-Wg3-Dk5-P2m7-IMegj7-Qq-Bar0z-Ow-TNVg","2a-Obo-RA5-NBRA63k-AZT8x-Nt5pvgjsd-Lxuw-Ga-OQCq8","2a-Obo-RA5-NBT0-Qfzz-EEDw3j-Jk-X3-Sxr-DH5wb0pxpq4","2a-Obo-RA5-NBd-Mdaa472y-Mui-Ickpq-BGa-JFgz-U7-MUoi","2a-Obo-RA5-NBd-Mdaa472y-Mui-OS6-Iwyv-SH9-SEDNJCCm","2a-Obo-RA5-NBhien68z5z-Zc8-BIa8ze0vp-Lw5-X92f-BI","2a-Obo-RB6b1l-JJ7q-PDQF6t-Qo7-Erft-ZLm-Fi-Bcpkt-UW-1","2a-Obo-RBd-Wuz-KPe-KPl-T4-Boec3-B6tc4-QAMTg-YUPd2-G","2a-Obo-RBd-Wuz5oig8k-Dp2kd-P6-T5k7o7-Du0tg-UQHTc","2a-Obo-RCy9xht-EP7-Mq4m-OYa-Lv-PMEML0-GZi-Ef5-Qeh-M","3ce9ab73-5c96-4b78-b9a1-b0117a68a33d","Cristiano-Ronaldo-1","DORAEMON-1","HONGNHU","MIU-BABIE-2","Shin-chan-1","Tom-And-jerry-1","a2c7d720-f81f-4b0b-ab64-c59f99f967ed","anh-7-red-madrid-1","ben-10-1","frame_ba_khi","hello-kitty-sieeu-cute-1","hom_nay_an_gi","ig","khung-ins","khung_anh_o_kitty_v_sao","khung_doraemon_shinchan_kitty","khung_hello_kitty_h_ng_pastel","khung_hello_kitty_pastel_ng_t_ng_o","khung_kh_ng_gian_xanh_pastel","khung_nh_hoa_pastel_vi_n_xanh_m_nh","khung_nh_n_pastel_vi_n_ren","khung_nh_pastel_vi_n_s_h_i_c_u","khung_nh_shin_chan_vi_n_m_nh","khung_nh_vu_ng_m_ng_nh_n_b_c","khung_vu_ng_ng_i_sao_h_ng_pastel","khung_xanh_v_tay_sao_v_ng","kitty-1","melody-1","pb_ech_xanh","pb_galaxy","pb_single_denim_ripped","pb_single_film_nostalgia","pb_single_y2k_silver_holo","pb_strawberry","pb_trung_bac_thao","pb_vien_hello_kitty","pb_vintage","realmadrid-1","sao-b-ng-1","th-ch-lofi-chill","transparent-frame-final","stk_gojo_satoru","stk_jollibee","stk_mu_ngu_khoc","stk_nak_ve_than","stk_shopee_food","stk_tai_tho","okay_wig","influencer","looks_maxxing","toothless","bye_brows","cutesy","sticker_face","flower_crown","love_bug"],"remote_filters":[{"uid":"pb_cortis_4cut","id":"pb_cortis_4cut","name":"cortis 4cut","category":"Photobooth 4 Ô","prompt":"pb_cortis_4cut","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_4cut.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_4cut.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_4cut.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_4cut.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_4cut.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_4cut.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_4cut.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_cortis_v1","id":"pb_cortis_v1","name":"cortis v1","category":"Photobooth 4 Ô","prompt":"pb_cortis_v1","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_v1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_v1.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_v1.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_v1.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_v1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_v1.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_v1.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_cortis_v2","id":"pb_cortis_v2","name":"cortis v2","category":"Photobooth 4 Ô","prompt":"pb_cortis_v2","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_v2.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_v2.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_v2.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_v2.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_v2.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_v2.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_v2.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_denim_ripped_2x2","id":"pb_denim_ripped_2x2","name":"denim ripped 2x2","category":"Photobooth 4 Ô","prompt":"pb_denim_ripped_2x2","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_denim_ripped_2x2.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_denim_ripped_2x2.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_denim_ripped_2x2.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_denim_ripped_2x2.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_denim_ripped_2x2.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_denim_ripped_2x2.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_denim_ripped_2x2.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_holo_4cut","id":"pb_holo_4cut","name":"holo 4cut","category":"Photobooth 4 Ô","prompt":"pb_holo_4cut","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_holo_4cut.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_holo_4cut.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_holo_4cut.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_holo_4cut.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_holo_4cut.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_holo_4cut.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_holo_4cut.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_meo_dang_yeu_4cut","id":"pb_meo_dang_yeu_4cut","name":"meo dang yeu 4cut","category":"Photobooth 4 Ô","prompt":"pb_meo_dang_yeu_4cut","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_meo_dang_yeu_4cut.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_meo_dang_yeu_4cut.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_meo_dang_yeu_4cut.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_meo_dang_yeu_4cut.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_meo_dang_yeu_4cut.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_meo_dang_yeu_4cut.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_meo_dang_yeu_4cut.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_photobooth_hello_kitty","id":"pb_photobooth_hello_kitty","name":"photobooth hello kitty","category":"Photobooth 4 Ô","prompt":"pb_photobooth_hello_kitty","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_photobooth_hello_kitty.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_photobooth_hello_kitty.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_photobooth_hello_kitty.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_photobooth_hello_kitty.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_photobooth_hello_kitty.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_photobooth_hello_kitty.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_photobooth_hello_kitty.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_ripped_paper_4cut","id":"pb_ripped_paper_4cut","name":"ripped paper 4cut","category":"Photobooth 4 Ô","prompt":"pb_ripped_paper_4cut","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_ripped_paper_4cut.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_ripped_paper_4cut.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_ripped_paper_4cut.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_ripped_paper_4cut.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_ripped_paper_4cut.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_ripped_paper_4cut.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_ripped_paper_4cut.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_scrapbook_ripped_4cut","id":"pb_scrapbook_ripped_4cut","name":"scrapbook ripped 4cut","category":"Photobooth 4 Ô","prompt":"pb_scrapbook_ripped_4cut","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_scrapbook_ripped_4cut.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_scrapbook_ripped_4cut.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_scrapbook_ripped_4cut.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_scrapbook_ripped_4cut.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_scrapbook_ripped_4cut.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_scrapbook_ripped_4cut.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_scrapbook_ripped_4cut.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_shinchan_4cut","id":"pb_shinchan_4cut","name":"shinchan 4cut","category":"Photobooth 4 Ô","prompt":"pb_shinchan_4cut","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_shinchan_4cut.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_shinchan_4cut.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_shinchan_4cut.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_shinchan_4cut.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_shinchan_4cut.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_shinchan_4cut.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_shinchan_4cut.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_supperman_4cut","id":"pb_supperman_4cut","name":"supperman 4cut","category":"Photobooth 4 Ô","prompt":"pb_supperman_4cut","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_supperman_4cut.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_supperman_4cut.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_supperman_4cut.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_supperman_4cut.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_supperman_4cut.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_supperman_4cut.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_supperman_4cut.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"photobooth_4cut","id":"photobooth_4cut","name":"photobooth 4cut","category":"Photobooth 4 Ô","prompt":"photobooth_4cut","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/photobooth_4cut.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/photobooth_4cut.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/photobooth_4cut.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/photobooth_4cut.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/photobooth_4cut.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/photobooth_4cut.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/photobooth_4cut.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"photobooth_cute","id":"photobooth_cute","name":"photobooth cute","category":"Photobooth 4 Ô","prompt":"photobooth_cute","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/photobooth_cute.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/photobooth_cute.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/photobooth_cute.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/photobooth_cute.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/photobooth_cute.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/photobooth_cute.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/photobooth_cute.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"1-WUpuku-NFzo-MMY6-JQMi-TKJX3-CD4alj-TTi-NTL2an-LVTzaj6-Ng-MPtx64-V7u-GDf-M9-S9-Hur","id":"1-WUpuku-NFzo-MMY6-JQMi-TKJX3-CD4alj-TTi-NTL2an-LVTzaj6-Ng-MPtx64-V7u-GDf-M9-S9-Hur","name":"1 WUpuku NFzo MMY6 JQMi TKJX3 CD4alj TTi NTL2an LVTzaj6 Ng MPtx64 V7u GDf M9 S9 Hur","category":"Khung Viền","prompt":"1-WUpuku-NFzo-MMY6-JQMi-TKJX3-CD4alj-TTi-NTL2an-LVTzaj6-Ng-MPtx64-V7u-GDf-M9-S9-Hur","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/1-WUpuku-NFzo-MMY6-JQMi-TKJX3-CD4alj-TTi-NTL2an-LVTzaj6-Ng-MPtx64-V7u-GDf-M9-S9-Hur.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/1-WUpuku-NFzo-MMY6-JQMi-TKJX3-CD4alj-TTi-NTL2an-LVTzaj6-Ng-MPtx64-V7u-GDf-M9-S9-Hur.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/1-WUpuku-NFzo-MMY6-JQMi-TKJX3-CD4alj-TTi-NTL2an-LVTzaj6-Ng-MPtx64-V7u-GDf-M9-S9-Hur.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/1-WUpuku-NFzo-MMY6-JQMi-TKJX3-CD4alj-TTi-NTL2an-LVTzaj6-Ng-MPtx64-V7u-GDf-M9-S9-Hur.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/1-WUpuku-NFzo-MMY6-JQMi-TKJX3-CD4alj-TTi-NTL2an-LVTzaj6-Ng-MPtx64-V7u-GDf-M9-S9-Hur.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/1-WUpuku-NFzo-MMY6-JQMi-TKJX3-CD4alj-TTi-NTL2an-LVTzaj6-Ng-MPtx64-V7u-GDf-M9-S9-Hur.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/1-WUpuku-NFzo-MMY6-JQMi-TKJX3-CD4alj-TTi-NTL2an-LVTzaj6-Ng-MPtx64-V7u-GDf-M9-S9-Hur.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"2a-Obo-R5x-JOh-Wr9a-VXI9q-Pe2-LJXTgr3el-Ar-Vlarj-M-1","id":"2a-Obo-R5x-JOh-Wr9a-VXI9q-Pe2-LJXTgr3el-Ar-Vlarj-M-1","name":"2a Obo R5x JOh Wr9a VXI9q Pe2 LJXTgr3el Ar Vlarj M 1","category":"Khung Viền","prompt":"2a-Obo-R5x-JOh-Wr9a-VXI9q-Pe2-LJXTgr3el-Ar-Vlarj-M-1","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R5x-JOh-Wr9a-VXI9q-Pe2-LJXTgr3el-Ar-Vlarj-M-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R5x-JOh-Wr9a-VXI9q-Pe2-LJXTgr3el-Ar-Vlarj-M-1.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R5x-JOh-Wr9a-VXI9q-Pe2-LJXTgr3el-Ar-Vlarj-M-1.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R5x-JOh-Wr9a-VXI9q-Pe2-LJXTgr3el-Ar-Vlarj-M-1.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R5x-JOh-Wr9a-VXI9q-Pe2-LJXTgr3el-Ar-Vlarj-M-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R5x-JOh-Wr9a-VXI9q-Pe2-LJXTgr3el-Ar-Vlarj-M-1.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R5x-JOh-Wr9a-VXI9q-Pe2-LJXTgr3el-Ar-Vlarj-M-1.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"2a-Obo-R9r-Jm-Snkzsux2vxzo2m-VOy-EVM5-TFU01-V4r2","id":"2a-Obo-R9r-Jm-Snkzsux2vxzo2m-VOy-EVM5-TFU01-V4r2","name":"2a Obo R9r Jm Snkzsux2vxzo2m VOy EVM5 TFU01 V4r2","category":"Khung Viền","prompt":"2a-Obo-R9r-Jm-Snkzsux2vxzo2m-VOy-EVM5-TFU01-V4r2","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jm-Snkzsux2vxzo2m-VOy-EVM5-TFU01-V4r2.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jm-Snkzsux2vxzo2m-VOy-EVM5-TFU01-V4r2.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jm-Snkzsux2vxzo2m-VOy-EVM5-TFU01-V4r2.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jm-Snkzsux2vxzo2m-VOy-EVM5-TFU01-V4r2.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jm-Snkzsux2vxzo2m-VOy-EVM5-TFU01-V4r2.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jm-Snkzsux2vxzo2m-VOy-EVM5-TFU01-V4r2.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jm-Snkzsux2vxzo2m-VOy-EVM5-TFU01-V4r2.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"2a-Obo-R9r-Jmf0-IWio-Ucl-NWd-Ez1m-EGMBi-WW8-Hn-Xc24","id":"2a-Obo-R9r-Jmf0-IWio-Ucl-NWd-Ez1m-EGMBi-WW8-Hn-Xc24","name":"2a Obo R9r Jmf0 IWio Ucl NWd Ez1m EGMBi WW8 Hn Xc24","category":"Khung Viền","prompt":"2a-Obo-R9r-Jmf0-IWio-Ucl-NWd-Ez1m-EGMBi-WW8-Hn-Xc24","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jmf0-IWio-Ucl-NWd-Ez1m-EGMBi-WW8-Hn-Xc24.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jmf0-IWio-Ucl-NWd-Ez1m-EGMBi-WW8-Hn-Xc24.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jmf0-IWio-Ucl-NWd-Ez1m-EGMBi-WW8-Hn-Xc24.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jmf0-IWio-Ucl-NWd-Ez1m-EGMBi-WW8-Hn-Xc24.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jmf0-IWio-Ucl-NWd-Ez1m-EGMBi-WW8-Hn-Xc24.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jmf0-IWio-Ucl-NWd-Ez1m-EGMBi-WW8-Hn-Xc24.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jmf0-IWio-Ucl-NWd-Ez1m-EGMBi-WW8-Hn-Xc24.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"2a-Obo-R9r-Jmq1r-PJKvy-N3j-LZt-Hc-Hdg9-Mq-Bcs9-Xsci","id":"2a-Obo-R9r-Jmq1r-PJKvy-N3j-LZt-Hc-Hdg9-Mq-Bcs9-Xsci","name":"2a Obo R9r Jmq1r PJKvy N3j LZt Hc Hdg9 Mq Bcs9 Xsci","category":"Khung Viền","prompt":"2a-Obo-R9r-Jmq1r-PJKvy-N3j-LZt-Hc-Hdg9-Mq-Bcs9-Xsci","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jmq1r-PJKvy-N3j-LZt-Hc-Hdg9-Mq-Bcs9-Xsci.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jmq1r-PJKvy-N3j-LZt-Hc-Hdg9-Mq-Bcs9-Xsci.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jmq1r-PJKvy-N3j-LZt-Hc-Hdg9-Mq-Bcs9-Xsci.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jmq1r-PJKvy-N3j-LZt-Hc-Hdg9-Mq-Bcs9-Xsci.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jmq1r-PJKvy-N3j-LZt-Hc-Hdg9-Mq-Bcs9-Xsci.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jmq1r-PJKvy-N3j-LZt-Hc-Hdg9-Mq-Bcs9-Xsci.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jmq1r-PJKvy-N3j-LZt-Hc-Hdg9-Mq-Bcs9-Xsci.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"2a-Obo-R9r-Jn3-Wg3-Dk5-P2m7-IMegj7-Qq-Bar0z-Ow-TNVg","id":"2a-Obo-R9r-Jn3-Wg3-Dk5-P2m7-IMegj7-Qq-Bar0z-Ow-TNVg","name":"2a Obo R9r Jn3 Wg3 Dk5 P2m7 IMegj7 Qq Bar0z Ow TNVg","category":"Khung Viền","prompt":"2a-Obo-R9r-Jn3-Wg3-Dk5-P2m7-IMegj7-Qq-Bar0z-Ow-TNVg","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jn3-Wg3-Dk5-P2m7-IMegj7-Qq-Bar0z-Ow-TNVg.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jn3-Wg3-Dk5-P2m7-IMegj7-Qq-Bar0z-Ow-TNVg.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jn3-Wg3-Dk5-P2m7-IMegj7-Qq-Bar0z-Ow-TNVg.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jn3-Wg3-Dk5-P2m7-IMegj7-Qq-Bar0z-Ow-TNVg.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jn3-Wg3-Dk5-P2m7-IMegj7-Qq-Bar0z-Ow-TNVg.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jn3-Wg3-Dk5-P2m7-IMegj7-Qq-Bar0z-Ow-TNVg.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jn3-Wg3-Dk5-P2m7-IMegj7-Qq-Bar0z-Ow-TNVg.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"2a-Obo-RA5-NBRA63k-AZT8x-Nt5pvgjsd-Lxuw-Ga-OQCq8","id":"2a-Obo-RA5-NBRA63k-AZT8x-Nt5pvgjsd-Lxuw-Ga-OQCq8","name":"2a Obo RA5 NBRA63k AZT8x Nt5pvgjsd Lxuw Ga OQCq8","category":"Khung Viền","prompt":"2a-Obo-RA5-NBRA63k-AZT8x-Nt5pvgjsd-Lxuw-Ga-OQCq8","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBRA63k-AZT8x-Nt5pvgjsd-Lxuw-Ga-OQCq8.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBRA63k-AZT8x-Nt5pvgjsd-Lxuw-Ga-OQCq8.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBRA63k-AZT8x-Nt5pvgjsd-Lxuw-Ga-OQCq8.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBRA63k-AZT8x-Nt5pvgjsd-Lxuw-Ga-OQCq8.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBRA63k-AZT8x-Nt5pvgjsd-Lxuw-Ga-OQCq8.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBRA63k-AZT8x-Nt5pvgjsd-Lxuw-Ga-OQCq8.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBRA63k-AZT8x-Nt5pvgjsd-Lxuw-Ga-OQCq8.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"2a-Obo-RA5-NBT0-Qfzz-EEDw3j-Jk-X3-Sxr-DH5wb0pxpq4","id":"2a-Obo-RA5-NBT0-Qfzz-EEDw3j-Jk-X3-Sxr-DH5wb0pxpq4","name":"2a Obo RA5 NBT0 Qfzz EEDw3j Jk X3 Sxr DH5wb0pxpq4","category":"Khung Viền","prompt":"2a-Obo-RA5-NBT0-Qfzz-EEDw3j-Jk-X3-Sxr-DH5wb0pxpq4","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBT0-Qfzz-EEDw3j-Jk-X3-Sxr-DH5wb0pxpq4.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBT0-Qfzz-EEDw3j-Jk-X3-Sxr-DH5wb0pxpq4.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBT0-Qfzz-EEDw3j-Jk-X3-Sxr-DH5wb0pxpq4.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBT0-Qfzz-EEDw3j-Jk-X3-Sxr-DH5wb0pxpq4.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBT0-Qfzz-EEDw3j-Jk-X3-Sxr-DH5wb0pxpq4.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBT0-Qfzz-EEDw3j-Jk-X3-Sxr-DH5wb0pxpq4.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBT0-Qfzz-EEDw3j-Jk-X3-Sxr-DH5wb0pxpq4.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"2a-Obo-RA5-NBd-Mdaa472y-Mui-Ickpq-BGa-JFgz-U7-MUoi","id":"2a-Obo-RA5-NBd-Mdaa472y-Mui-Ickpq-BGa-JFgz-U7-MUoi","name":"2a Obo RA5 NBd Mdaa472y Mui Ickpq BGa JFgz U7 MUoi","category":"Khung Viền","prompt":"2a-Obo-RA5-NBd-Mdaa472y-Mui-Ickpq-BGa-JFgz-U7-MUoi","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBd-Mdaa472y-Mui-Ickpq-BGa-JFgz-U7-MUoi.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBd-Mdaa472y-Mui-Ickpq-BGa-JFgz-U7-MUoi.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBd-Mdaa472y-Mui-Ickpq-BGa-JFgz-U7-MUoi.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBd-Mdaa472y-Mui-Ickpq-BGa-JFgz-U7-MUoi.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBd-Mdaa472y-Mui-Ickpq-BGa-JFgz-U7-MUoi.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBd-Mdaa472y-Mui-Ickpq-BGa-JFgz-U7-MUoi.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBd-Mdaa472y-Mui-Ickpq-BGa-JFgz-U7-MUoi.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"2a-Obo-RA5-NBd-Mdaa472y-Mui-OS6-Iwyv-SH9-SEDNJCCm","id":"2a-Obo-RA5-NBd-Mdaa472y-Mui-OS6-Iwyv-SH9-SEDNJCCm","name":"2a Obo RA5 NBd Mdaa472y Mui OS6 Iwyv SH9 SEDNJCCm","category":"Khung Viền","prompt":"2a-Obo-RA5-NBd-Mdaa472y-Mui-OS6-Iwyv-SH9-SEDNJCCm","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBd-Mdaa472y-Mui-OS6-Iwyv-SH9-SEDNJCCm.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBd-Mdaa472y-Mui-OS6-Iwyv-SH9-SEDNJCCm.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBd-Mdaa472y-Mui-OS6-Iwyv-SH9-SEDNJCCm.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBd-Mdaa472y-Mui-OS6-Iwyv-SH9-SEDNJCCm.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBd-Mdaa472y-Mui-OS6-Iwyv-SH9-SEDNJCCm.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBd-Mdaa472y-Mui-OS6-Iwyv-SH9-SEDNJCCm.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBd-Mdaa472y-Mui-OS6-Iwyv-SH9-SEDNJCCm.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"2a-Obo-RA5-NBhien68z5z-Zc8-BIa8ze0vp-Lw5-X92f-BI","id":"2a-Obo-RA5-NBhien68z5z-Zc8-BIa8ze0vp-Lw5-X92f-BI","name":"2a Obo RA5 NBhien68z5z Zc8 BIa8ze0vp Lw5 X92f BI","category":"Khung Viền","prompt":"2a-Obo-RA5-NBhien68z5z-Zc8-BIa8ze0vp-Lw5-X92f-BI","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBhien68z5z-Zc8-BIa8ze0vp-Lw5-X92f-BI.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBhien68z5z-Zc8-BIa8ze0vp-Lw5-X92f-BI.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBhien68z5z-Zc8-BIa8ze0vp-Lw5-X92f-BI.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBhien68z5z-Zc8-BIa8ze0vp-Lw5-X92f-BI.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBhien68z5z-Zc8-BIa8ze0vp-Lw5-X92f-BI.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBhien68z5z-Zc8-BIa8ze0vp-Lw5-X92f-BI.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBhien68z5z-Zc8-BIa8ze0vp-Lw5-X92f-BI.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"2a-Obo-RB6b1l-JJ7q-PDQF6t-Qo7-Erft-ZLm-Fi-Bcpkt-UW-1","id":"2a-Obo-RB6b1l-JJ7q-PDQF6t-Qo7-Erft-ZLm-Fi-Bcpkt-UW-1","name":"2a Obo RB6b1l JJ7q PDQF6t Qo7 Erft ZLm Fi Bcpkt UW 1","category":"Khung Viền","prompt":"2a-Obo-RB6b1l-JJ7q-PDQF6t-Qo7-Erft-ZLm-Fi-Bcpkt-UW-1","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RB6b1l-JJ7q-PDQF6t-Qo7-Erft-ZLm-Fi-Bcpkt-UW-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RB6b1l-JJ7q-PDQF6t-Qo7-Erft-ZLm-Fi-Bcpkt-UW-1.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RB6b1l-JJ7q-PDQF6t-Qo7-Erft-ZLm-Fi-Bcpkt-UW-1.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RB6b1l-JJ7q-PDQF6t-Qo7-Erft-ZLm-Fi-Bcpkt-UW-1.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RB6b1l-JJ7q-PDQF6t-Qo7-Erft-ZLm-Fi-Bcpkt-UW-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RB6b1l-JJ7q-PDQF6t-Qo7-Erft-ZLm-Fi-Bcpkt-UW-1.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RB6b1l-JJ7q-PDQF6t-Qo7-Erft-ZLm-Fi-Bcpkt-UW-1.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"2a-Obo-RBd-Wuz-KPe-KPl-T4-Boec3-B6tc4-QAMTg-YUPd2-G","id":"2a-Obo-RBd-Wuz-KPe-KPl-T4-Boec3-B6tc4-QAMTg-YUPd2-G","name":"2a Obo RBd Wuz KPe KPl T4 Boec3 B6tc4 QAMTg YUPd2 G","category":"Khung Viền","prompt":"2a-Obo-RBd-Wuz-KPe-KPl-T4-Boec3-B6tc4-QAMTg-YUPd2-G","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RBd-Wuz-KPe-KPl-T4-Boec3-B6tc4-QAMTg-YUPd2-G.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RBd-Wuz-KPe-KPl-T4-Boec3-B6tc4-QAMTg-YUPd2-G.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RBd-Wuz-KPe-KPl-T4-Boec3-B6tc4-QAMTg-YUPd2-G.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RBd-Wuz-KPe-KPl-T4-Boec3-B6tc4-QAMTg-YUPd2-G.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RBd-Wuz-KPe-KPl-T4-Boec3-B6tc4-QAMTg-YUPd2-G.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RBd-Wuz-KPe-KPl-T4-Boec3-B6tc4-QAMTg-YUPd2-G.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RBd-Wuz-KPe-KPl-T4-Boec3-B6tc4-QAMTg-YUPd2-G.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"2a-Obo-RBd-Wuz5oig8k-Dp2kd-P6-T5k7o7-Du0tg-UQHTc","id":"2a-Obo-RBd-Wuz5oig8k-Dp2kd-P6-T5k7o7-Du0tg-UQHTc","name":"2a Obo RBd Wuz5oig8k Dp2kd P6 T5k7o7 Du0tg UQHTc","category":"Khung Viền","prompt":"2a-Obo-RBd-Wuz5oig8k-Dp2kd-P6-T5k7o7-Du0tg-UQHTc","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RBd-Wuz5oig8k-Dp2kd-P6-T5k7o7-Du0tg-UQHTc.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RBd-Wuz5oig8k-Dp2kd-P6-T5k7o7-Du0tg-UQHTc.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RBd-Wuz5oig8k-Dp2kd-P6-T5k7o7-Du0tg-UQHTc.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RBd-Wuz5oig8k-Dp2kd-P6-T5k7o7-Du0tg-UQHTc.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RBd-Wuz5oig8k-Dp2kd-P6-T5k7o7-Du0tg-UQHTc.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RBd-Wuz5oig8k-Dp2kd-P6-T5k7o7-Du0tg-UQHTc.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RBd-Wuz5oig8k-Dp2kd-P6-T5k7o7-Du0tg-UQHTc.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"2a-Obo-RCy9xht-EP7-Mq4m-OYa-Lv-PMEML0-GZi-Ef5-Qeh-M","id":"2a-Obo-RCy9xht-EP7-Mq4m-OYa-Lv-PMEML0-GZi-Ef5-Qeh-M","name":"2a Obo RCy9xht EP7 Mq4m OYa Lv PMEML0 GZi Ef5 Qeh M","category":"Khung Viền","prompt":"2a-Obo-RCy9xht-EP7-Mq4m-OYa-Lv-PMEML0-GZi-Ef5-Qeh-M","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RCy9xht-EP7-Mq4m-OYa-Lv-PMEML0-GZi-Ef5-Qeh-M.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RCy9xht-EP7-Mq4m-OYa-Lv-PMEML0-GZi-Ef5-Qeh-M.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RCy9xht-EP7-Mq4m-OYa-Lv-PMEML0-GZi-Ef5-Qeh-M.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RCy9xht-EP7-Mq4m-OYa-Lv-PMEML0-GZi-Ef5-Qeh-M.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RCy9xht-EP7-Mq4m-OYa-Lv-PMEML0-GZi-Ef5-Qeh-M.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RCy9xht-EP7-Mq4m-OYa-Lv-PMEML0-GZi-Ef5-Qeh-M.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RCy9xht-EP7-Mq4m-OYa-Lv-PMEML0-GZi-Ef5-Qeh-M.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"3ce9ab73-5c96-4b78-b9a1-b0117a68a33d","id":"3ce9ab73-5c96-4b78-b9a1-b0117a68a33d","name":"3ce9ab73 5c96 4b78 b9a1 b0117a68a33d","category":"Khung Viền","prompt":"3ce9ab73-5c96-4b78-b9a1-b0117a68a33d","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/3ce9ab73-5c96-4b78-b9a1-b0117a68a33d.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/3ce9ab73-5c96-4b78-b9a1-b0117a68a33d.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/3ce9ab73-5c96-4b78-b9a1-b0117a68a33d.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/3ce9ab73-5c96-4b78-b9a1-b0117a68a33d.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/3ce9ab73-5c96-4b78-b9a1-b0117a68a33d.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/3ce9ab73-5c96-4b78-b9a1-b0117a68a33d.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/3ce9ab73-5c96-4b78-b9a1-b0117a68a33d.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"Cristiano-Ronaldo-1","id":"Cristiano-Ronaldo-1","name":"Cristiano Ronaldo 1","category":"Khung Viền","prompt":"Cristiano-Ronaldo-1","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Cristiano-Ronaldo-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Cristiano-Ronaldo-1.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Cristiano-Ronaldo-1.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Cristiano-Ronaldo-1.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Cristiano-Ronaldo-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Cristiano-Ronaldo-1.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Cristiano-Ronaldo-1.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"DORAEMON-1","id":"DORAEMON-1","name":"DORAEMON 1","category":"Khung Viền","prompt":"DORAEMON-1","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/DORAEMON-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/DORAEMON-1.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/DORAEMON-1.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/DORAEMON-1.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/DORAEMON-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/DORAEMON-1.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/DORAEMON-1.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"HONGNHU","id":"HONGNHU","name":"HONGNHU","category":"Khung Viền","prompt":"HONGNHU","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/HONGNHU.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/HONGNHU.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/HONGNHU.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/HONGNHU.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/HONGNHU.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/HONGNHU.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/HONGNHU.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"MIU-BABIE-2","id":"MIU-BABIE-2","name":"MIU BABIE 2","category":"Khung Viền","prompt":"MIU-BABIE-2","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/MIU-BABIE-2.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/MIU-BABIE-2.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/MIU-BABIE-2.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/MIU-BABIE-2.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/MIU-BABIE-2.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/MIU-BABIE-2.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/MIU-BABIE-2.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"Shin-chan-1","id":"Shin-chan-1","name":"Shin chan 1","category":"Khung Viền","prompt":"Shin-chan-1","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Shin-chan-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Shin-chan-1.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Shin-chan-1.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Shin-chan-1.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Shin-chan-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Shin-chan-1.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Shin-chan-1.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"Tom-And-jerry-1","id":"Tom-And-jerry-1","name":"Tom And jerry 1","category":"Khung Viền","prompt":"Tom-And-jerry-1","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Tom-And-jerry-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Tom-And-jerry-1.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Tom-And-jerry-1.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Tom-And-jerry-1.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Tom-And-jerry-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Tom-And-jerry-1.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Tom-And-jerry-1.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"a2c7d720-f81f-4b0b-ab64-c59f99f967ed","id":"a2c7d720-f81f-4b0b-ab64-c59f99f967ed","name":"a2c7d720 f81f 4b0b ab64 c59f99f967ed","category":"Khung Viền","prompt":"a2c7d720-f81f-4b0b-ab64-c59f99f967ed","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/a2c7d720-f81f-4b0b-ab64-c59f99f967ed.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/a2c7d720-f81f-4b0b-ab64-c59f99f967ed.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/a2c7d720-f81f-4b0b-ab64-c59f99f967ed.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/a2c7d720-f81f-4b0b-ab64-c59f99f967ed.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/a2c7d720-f81f-4b0b-ab64-c59f99f967ed.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/a2c7d720-f81f-4b0b-ab64-c59f99f967ed.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/a2c7d720-f81f-4b0b-ab64-c59f99f967ed.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"anh-7-red-madrid-1","id":"anh-7-red-madrid-1","name":"anh 7 red madrid 1","category":"Khung Viền","prompt":"anh-7-red-madrid-1","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/anh-7-red-madrid-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/anh-7-red-madrid-1.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/anh-7-red-madrid-1.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/anh-7-red-madrid-1.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/anh-7-red-madrid-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/anh-7-red-madrid-1.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/anh-7-red-madrid-1.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"ben-10-1","id":"ben-10-1","name":"ben 10 1","category":"Khung Viền","prompt":"ben-10-1","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/ben-10-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/ben-10-1.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/ben-10-1.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/ben-10-1.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/ben-10-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/ben-10-1.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/ben-10-1.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"frame_ba_khi","id":"frame_ba_khi","name":"frame ba khi","category":"Khung Viền","prompt":"frame_ba_khi","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/frame_ba_khi.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/frame_ba_khi.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/frame_ba_khi.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/frame_ba_khi.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/frame_ba_khi.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/frame_ba_khi.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/frame_ba_khi.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"hello-kitty-sieeu-cute-1","id":"hello-kitty-sieeu-cute-1","name":"hello kitty sieeu cute 1","category":"Khung Viền","prompt":"hello-kitty-sieeu-cute-1","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/hello-kitty-sieeu-cute-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/hello-kitty-sieeu-cute-1.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/hello-kitty-sieeu-cute-1.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/hello-kitty-sieeu-cute-1.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/hello-kitty-sieeu-cute-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/hello-kitty-sieeu-cute-1.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/hello-kitty-sieeu-cute-1.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"hom_nay_an_gi","id":"hom_nay_an_gi","name":"hom nay an gi","category":"Khung Viền","prompt":"hom_nay_an_gi","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/hom_nay_an_gi.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/hom_nay_an_gi.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/hom_nay_an_gi.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/hom_nay_an_gi.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/hom_nay_an_gi.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/hom_nay_an_gi.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/hom_nay_an_gi.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"ig","id":"ig","name":"ig","category":"Khung Viền","prompt":"ig","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/ig.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/ig.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/ig.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/ig.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/ig.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/ig.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/ig.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"khung-ins","id":"khung-ins","name":"khung ins","category":"Khung Viền","prompt":"khung-ins","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung-ins.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung-ins.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung-ins.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung-ins.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung-ins.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung-ins.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung-ins.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"khung_anh_o_kitty_v_sao","id":"khung_anh_o_kitty_v_sao","name":"khung anh o kitty v sao","category":"Khung Viền","prompt":"khung_anh_o_kitty_v_sao","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_anh_o_kitty_v_sao.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_anh_o_kitty_v_sao.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_anh_o_kitty_v_sao.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_anh_o_kitty_v_sao.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_anh_o_kitty_v_sao.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_anh_o_kitty_v_sao.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_anh_o_kitty_v_sao.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"khung_doraemon_shinchan_kitty","id":"khung_doraemon_shinchan_kitty","name":"khung doraemon shinchan kitty","category":"Khung Viền","prompt":"khung_doraemon_shinchan_kitty","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_doraemon_shinchan_kitty.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_doraemon_shinchan_kitty.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_doraemon_shinchan_kitty.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_doraemon_shinchan_kitty.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_doraemon_shinchan_kitty.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_doraemon_shinchan_kitty.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_doraemon_shinchan_kitty.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"khung_hello_kitty_h_ng_pastel","id":"khung_hello_kitty_h_ng_pastel","name":"khung hello kitty h ng pastel","category":"Khung Viền","prompt":"khung_hello_kitty_h_ng_pastel","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_hello_kitty_h_ng_pastel.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_hello_kitty_h_ng_pastel.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_hello_kitty_h_ng_pastel.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_hello_kitty_h_ng_pastel.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_hello_kitty_h_ng_pastel.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_hello_kitty_h_ng_pastel.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_hello_kitty_h_ng_pastel.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"khung_hello_kitty_pastel_ng_t_ng_o","id":"khung_hello_kitty_pastel_ng_t_ng_o","name":"khung hello kitty pastel ng t ng o","category":"Khung Viền","prompt":"khung_hello_kitty_pastel_ng_t_ng_o","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_hello_kitty_pastel_ng_t_ng_o.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_hello_kitty_pastel_ng_t_ng_o.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_hello_kitty_pastel_ng_t_ng_o.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_hello_kitty_pastel_ng_t_ng_o.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_hello_kitty_pastel_ng_t_ng_o.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_hello_kitty_pastel_ng_t_ng_o.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_hello_kitty_pastel_ng_t_ng_o.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"khung_kh_ng_gian_xanh_pastel","id":"khung_kh_ng_gian_xanh_pastel","name":"khung kh ng gian xanh pastel","category":"Khung Viền","prompt":"khung_kh_ng_gian_xanh_pastel","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_kh_ng_gian_xanh_pastel.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_kh_ng_gian_xanh_pastel.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_kh_ng_gian_xanh_pastel.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_kh_ng_gian_xanh_pastel.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_kh_ng_gian_xanh_pastel.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_kh_ng_gian_xanh_pastel.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_kh_ng_gian_xanh_pastel.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"khung_nh_hoa_pastel_vi_n_xanh_m_nh","id":"khung_nh_hoa_pastel_vi_n_xanh_m_nh","name":"khung nh hoa pastel vi n xanh m nh","category":"Khung Viền","prompt":"khung_nh_hoa_pastel_vi_n_xanh_m_nh","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_hoa_pastel_vi_n_xanh_m_nh.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_hoa_pastel_vi_n_xanh_m_nh.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_hoa_pastel_vi_n_xanh_m_nh.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_hoa_pastel_vi_n_xanh_m_nh.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_hoa_pastel_vi_n_xanh_m_nh.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_hoa_pastel_vi_n_xanh_m_nh.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_hoa_pastel_vi_n_xanh_m_nh.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"khung_nh_n_pastel_vi_n_ren","id":"khung_nh_n_pastel_vi_n_ren","name":"khung nh n pastel vi n ren","category":"Khung Viền","prompt":"khung_nh_n_pastel_vi_n_ren","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_n_pastel_vi_n_ren.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_n_pastel_vi_n_ren.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_n_pastel_vi_n_ren.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_n_pastel_vi_n_ren.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_n_pastel_vi_n_ren.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_n_pastel_vi_n_ren.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_n_pastel_vi_n_ren.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"khung_nh_pastel_vi_n_s_h_i_c_u","id":"khung_nh_pastel_vi_n_s_h_i_c_u","name":"khung nh pastel vi n s h i c u","category":"Khung Viền","prompt":"khung_nh_pastel_vi_n_s_h_i_c_u","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_pastel_vi_n_s_h_i_c_u.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_pastel_vi_n_s_h_i_c_u.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_pastel_vi_n_s_h_i_c_u.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_pastel_vi_n_s_h_i_c_u.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_pastel_vi_n_s_h_i_c_u.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_pastel_vi_n_s_h_i_c_u.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_pastel_vi_n_s_h_i_c_u.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"khung_nh_shin_chan_vi_n_m_nh","id":"khung_nh_shin_chan_vi_n_m_nh","name":"khung nh shin chan vi n m nh","category":"Khung Viền","prompt":"khung_nh_shin_chan_vi_n_m_nh","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_shin_chan_vi_n_m_nh.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_shin_chan_vi_n_m_nh.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_shin_chan_vi_n_m_nh.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_shin_chan_vi_n_m_nh.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_shin_chan_vi_n_m_nh.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_shin_chan_vi_n_m_nh.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_shin_chan_vi_n_m_nh.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"khung_nh_vu_ng_m_ng_nh_n_b_c","id":"khung_nh_vu_ng_m_ng_nh_n_b_c","name":"khung nh vu ng m ng nh n b c","category":"Khung Viền","prompt":"khung_nh_vu_ng_m_ng_nh_n_b_c","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_vu_ng_m_ng_nh_n_b_c.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_vu_ng_m_ng_nh_n_b_c.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_vu_ng_m_ng_nh_n_b_c.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_vu_ng_m_ng_nh_n_b_c.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_vu_ng_m_ng_nh_n_b_c.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_vu_ng_m_ng_nh_n_b_c.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_vu_ng_m_ng_nh_n_b_c.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"khung_vu_ng_ng_i_sao_h_ng_pastel","id":"khung_vu_ng_ng_i_sao_h_ng_pastel","name":"khung vu ng ng i sao h ng pastel","category":"Khung Viền","prompt":"khung_vu_ng_ng_i_sao_h_ng_pastel","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_vu_ng_ng_i_sao_h_ng_pastel.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_vu_ng_ng_i_sao_h_ng_pastel.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_vu_ng_ng_i_sao_h_ng_pastel.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_vu_ng_ng_i_sao_h_ng_pastel.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_vu_ng_ng_i_sao_h_ng_pastel.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_vu_ng_ng_i_sao_h_ng_pastel.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_vu_ng_ng_i_sao_h_ng_pastel.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"khung_xanh_v_tay_sao_v_ng","id":"khung_xanh_v_tay_sao_v_ng","name":"khung xanh v tay sao v ng","category":"Khung Viền","prompt":"khung_xanh_v_tay_sao_v_ng","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_xanh_v_tay_sao_v_ng.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_xanh_v_tay_sao_v_ng.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_xanh_v_tay_sao_v_ng.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_xanh_v_tay_sao_v_ng.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_xanh_v_tay_sao_v_ng.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_xanh_v_tay_sao_v_ng.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_xanh_v_tay_sao_v_ng.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kitty-1","id":"kitty-1","name":"kitty 1","category":"Khung Viền","prompt":"kitty-1","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/kitty-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/kitty-1.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/kitty-1.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/kitty-1.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/kitty-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/kitty-1.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/kitty-1.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"melody-1","id":"melody-1","name":"melody 1","category":"Khung Viền","prompt":"melody-1","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/melody-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/melody-1.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/melody-1.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/melody-1.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/melody-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/melody-1.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/melody-1.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_ech_xanh","id":"pb_ech_xanh","name":"ech xanh","category":"Khung Viền","prompt":"pb_ech_xanh","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_ech_xanh.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_ech_xanh.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_ech_xanh.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_ech_xanh.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_ech_xanh.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_ech_xanh.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_ech_xanh.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_galaxy","id":"pb_galaxy","name":"galaxy","category":"Khung Viền","prompt":"pb_galaxy","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_galaxy.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_galaxy.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_galaxy.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_galaxy.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_galaxy.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_galaxy.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_galaxy.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_single_denim_ripped","id":"pb_single_denim_ripped","name":"single denim ripped","category":"Khung Viền","prompt":"pb_single_denim_ripped","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_denim_ripped.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_denim_ripped.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_denim_ripped.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_denim_ripped.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_denim_ripped.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_denim_ripped.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_denim_ripped.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_single_film_nostalgia","id":"pb_single_film_nostalgia","name":"single film nostalgia","category":"Khung Viền","prompt":"pb_single_film_nostalgia","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_film_nostalgia.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_film_nostalgia.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_film_nostalgia.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_film_nostalgia.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_film_nostalgia.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_film_nostalgia.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_film_nostalgia.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_single_y2k_silver_holo","id":"pb_single_y2k_silver_holo","name":"single y2k silver holo","category":"Khung Viền","prompt":"pb_single_y2k_silver_holo","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_y2k_silver_holo.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_y2k_silver_holo.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_y2k_silver_holo.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_y2k_silver_holo.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_y2k_silver_holo.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_y2k_silver_holo.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_y2k_silver_holo.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_strawberry","id":"pb_strawberry","name":"strawberry","category":"Khung Viền","prompt":"pb_strawberry","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_strawberry.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_strawberry.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_strawberry.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_strawberry.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_strawberry.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_strawberry.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_strawberry.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_trung_bac_thao","id":"pb_trung_bac_thao","name":"trung bac thao","category":"Khung Viền","prompt":"pb_trung_bac_thao","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_trung_bac_thao.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_trung_bac_thao.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_trung_bac_thao.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_trung_bac_thao.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_trung_bac_thao.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_trung_bac_thao.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_trung_bac_thao.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_vien_hello_kitty","id":"pb_vien_hello_kitty","name":"vien hello kitty","category":"Khung Viền","prompt":"pb_vien_hello_kitty","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_vien_hello_kitty.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_vien_hello_kitty.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_vien_hello_kitty.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_vien_hello_kitty.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_vien_hello_kitty.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_vien_hello_kitty.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_vien_hello_kitty.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_vintage","id":"pb_vintage","name":"vintage","category":"Khung Viền","prompt":"pb_vintage","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_vintage.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_vintage.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_vintage.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_vintage.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_vintage.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_vintage.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_vintage.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"realmadrid-1","id":"realmadrid-1","name":"realmadrid 1","category":"Khung Viền","prompt":"realmadrid-1","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/realmadrid-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/realmadrid-1.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/realmadrid-1.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/realmadrid-1.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/realmadrid-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/realmadrid-1.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/realmadrid-1.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"sao-b-ng-1","id":"sao-b-ng-1","name":"sao b ng 1","category":"Khung Viền","prompt":"sao-b-ng-1","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/sao-b-ng-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/sao-b-ng-1.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/sao-b-ng-1.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/sao-b-ng-1.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/sao-b-ng-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/sao-b-ng-1.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/sao-b-ng-1.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"th-ch-lofi-chill","id":"th-ch-lofi-chill","name":"th ch lofi chill","category":"Khung Viền","prompt":"th-ch-lofi-chill","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/th-ch-lofi-chill.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/th-ch-lofi-chill.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/th-ch-lofi-chill.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/th-ch-lofi-chill.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/th-ch-lofi-chill.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/th-ch-lofi-chill.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/th-ch-lofi-chill.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"transparent-frame-final","id":"transparent-frame-final","name":"transparent frame final","category":"Khung Viền","prompt":"transparent-frame-final","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/transparent-frame-final.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/transparent-frame-final.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/transparent-frame-final.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/transparent-frame-final.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/transparent-frame-final.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/transparent-frame-final.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/transparent-frame-final.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"stk_gojo_satoru","id":"stk_gojo_satoru","name":"gojo satoru","category":"Sticker","prompt":"stk_gojo_satoru","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_gojo_satoru.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_gojo_satoru.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_gojo_satoru.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_gojo_satoru.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_gojo_satoru.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_gojo_satoru.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_gojo_satoru.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"stk_jollibee","id":"stk_jollibee","name":"jollibee","category":"Sticker","prompt":"stk_jollibee","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_jollibee.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_jollibee.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_jollibee.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_jollibee.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_jollibee.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_jollibee.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_jollibee.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"stk_mu_ngu_khoc","id":"stk_mu_ngu_khoc","name":"mu ngu khoc","category":"Sticker","prompt":"stk_mu_ngu_khoc","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_mu_ngu_khoc.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_mu_ngu_khoc.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_mu_ngu_khoc.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_mu_ngu_khoc.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_mu_ngu_khoc.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_mu_ngu_khoc.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_mu_ngu_khoc.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"stk_nak_ve_than","id":"stk_nak_ve_than","name":"nak ve than","category":"Sticker","prompt":"stk_nak_ve_than","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_nak_ve_than.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_nak_ve_than.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_nak_ve_than.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_nak_ve_than.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_nak_ve_than.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_nak_ve_than.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_nak_ve_than.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"stk_shopee_food","id":"stk_shopee_food","name":"shopee food","category":"Sticker","prompt":"stk_shopee_food","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_shopee_food.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_shopee_food.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_shopee_food.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_shopee_food.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_shopee_food.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_shopee_food.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_shopee_food.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"stk_tai_tho","id":"stk_tai_tho","name":"tai tho","category":"Sticker","prompt":"stk_tai_tho","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_tai_tho.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_tai_tho.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_tai_tho.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_tai_tho.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_tai_tho.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_tai_tho.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_tai_tho.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true}],"remoteFilters":[{"uid":"pb_cortis_4cut","id":"pb_cortis_4cut","name":"cortis 4cut","category":"Photobooth 4 Ô","prompt":"pb_cortis_4cut","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_4cut.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_4cut.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_4cut.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_4cut.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_4cut.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_4cut.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_4cut.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_cortis_v1","id":"pb_cortis_v1","name":"cortis v1","category":"Photobooth 4 Ô","prompt":"pb_cortis_v1","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_v1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_v1.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_v1.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_v1.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_v1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_v1.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_v1.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_cortis_v2","id":"pb_cortis_v2","name":"cortis v2","category":"Photobooth 4 Ô","prompt":"pb_cortis_v2","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_v2.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_v2.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_v2.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_v2.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_v2.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_v2.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_v2.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_denim_ripped_2x2","id":"pb_denim_ripped_2x2","name":"denim ripped 2x2","category":"Photobooth 4 Ô","prompt":"pb_denim_ripped_2x2","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_denim_ripped_2x2.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_denim_ripped_2x2.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_denim_ripped_2x2.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_denim_ripped_2x2.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_denim_ripped_2x2.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_denim_ripped_2x2.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_denim_ripped_2x2.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_holo_4cut","id":"pb_holo_4cut","name":"holo 4cut","category":"Photobooth 4 Ô","prompt":"pb_holo_4cut","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_holo_4cut.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_holo_4cut.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_holo_4cut.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_holo_4cut.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_holo_4cut.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_holo_4cut.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_holo_4cut.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_meo_dang_yeu_4cut","id":"pb_meo_dang_yeu_4cut","name":"meo dang yeu 4cut","category":"Photobooth 4 Ô","prompt":"pb_meo_dang_yeu_4cut","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_meo_dang_yeu_4cut.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_meo_dang_yeu_4cut.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_meo_dang_yeu_4cut.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_meo_dang_yeu_4cut.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_meo_dang_yeu_4cut.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_meo_dang_yeu_4cut.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_meo_dang_yeu_4cut.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_photobooth_hello_kitty","id":"pb_photobooth_hello_kitty","name":"photobooth hello kitty","category":"Photobooth 4 Ô","prompt":"pb_photobooth_hello_kitty","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_photobooth_hello_kitty.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_photobooth_hello_kitty.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_photobooth_hello_kitty.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_photobooth_hello_kitty.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_photobooth_hello_kitty.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_photobooth_hello_kitty.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_photobooth_hello_kitty.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_ripped_paper_4cut","id":"pb_ripped_paper_4cut","name":"ripped paper 4cut","category":"Photobooth 4 Ô","prompt":"pb_ripped_paper_4cut","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_ripped_paper_4cut.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_ripped_paper_4cut.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_ripped_paper_4cut.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_ripped_paper_4cut.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_ripped_paper_4cut.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_ripped_paper_4cut.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_ripped_paper_4cut.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_scrapbook_ripped_4cut","id":"pb_scrapbook_ripped_4cut","name":"scrapbook ripped 4cut","category":"Photobooth 4 Ô","prompt":"pb_scrapbook_ripped_4cut","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_scrapbook_ripped_4cut.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_scrapbook_ripped_4cut.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_scrapbook_ripped_4cut.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_scrapbook_ripped_4cut.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_scrapbook_ripped_4cut.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_scrapbook_ripped_4cut.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_scrapbook_ripped_4cut.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_shinchan_4cut","id":"pb_shinchan_4cut","name":"shinchan 4cut","category":"Photobooth 4 Ô","prompt":"pb_shinchan_4cut","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_shinchan_4cut.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_shinchan_4cut.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_shinchan_4cut.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_shinchan_4cut.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_shinchan_4cut.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_shinchan_4cut.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_shinchan_4cut.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_supperman_4cut","id":"pb_supperman_4cut","name":"supperman 4cut","category":"Photobooth 4 Ô","prompt":"pb_supperman_4cut","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_supperman_4cut.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_supperman_4cut.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_supperman_4cut.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_supperman_4cut.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_supperman_4cut.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_supperman_4cut.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_supperman_4cut.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"photobooth_4cut","id":"photobooth_4cut","name":"photobooth 4cut","category":"Photobooth 4 Ô","prompt":"photobooth_4cut","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/photobooth_4cut.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/photobooth_4cut.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/photobooth_4cut.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/photobooth_4cut.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/photobooth_4cut.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/photobooth_4cut.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/photobooth_4cut.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"photobooth_cute","id":"photobooth_cute","name":"photobooth cute","category":"Photobooth 4 Ô","prompt":"photobooth_cute","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/photobooth_cute.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/photobooth_cute.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/photobooth_cute.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/photobooth_cute.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/photobooth_cute.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/photobooth_cute.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/photobooth_cute.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"1-WUpuku-NFzo-MMY6-JQMi-TKJX3-CD4alj-TTi-NTL2an-LVTzaj6-Ng-MPtx64-V7u-GDf-M9-S9-Hur","id":"1-WUpuku-NFzo-MMY6-JQMi-TKJX3-CD4alj-TTi-NTL2an-LVTzaj6-Ng-MPtx64-V7u-GDf-M9-S9-Hur","name":"1 WUpuku NFzo MMY6 JQMi TKJX3 CD4alj TTi NTL2an LVTzaj6 Ng MPtx64 V7u GDf M9 S9 Hur","category":"Khung Viền","prompt":"1-WUpuku-NFzo-MMY6-JQMi-TKJX3-CD4alj-TTi-NTL2an-LVTzaj6-Ng-MPtx64-V7u-GDf-M9-S9-Hur","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/1-WUpuku-NFzo-MMY6-JQMi-TKJX3-CD4alj-TTi-NTL2an-LVTzaj6-Ng-MPtx64-V7u-GDf-M9-S9-Hur.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/1-WUpuku-NFzo-MMY6-JQMi-TKJX3-CD4alj-TTi-NTL2an-LVTzaj6-Ng-MPtx64-V7u-GDf-M9-S9-Hur.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/1-WUpuku-NFzo-MMY6-JQMi-TKJX3-CD4alj-TTi-NTL2an-LVTzaj6-Ng-MPtx64-V7u-GDf-M9-S9-Hur.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/1-WUpuku-NFzo-MMY6-JQMi-TKJX3-CD4alj-TTi-NTL2an-LVTzaj6-Ng-MPtx64-V7u-GDf-M9-S9-Hur.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/1-WUpuku-NFzo-MMY6-JQMi-TKJX3-CD4alj-TTi-NTL2an-LVTzaj6-Ng-MPtx64-V7u-GDf-M9-S9-Hur.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/1-WUpuku-NFzo-MMY6-JQMi-TKJX3-CD4alj-TTi-NTL2an-LVTzaj6-Ng-MPtx64-V7u-GDf-M9-S9-Hur.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/1-WUpuku-NFzo-MMY6-JQMi-TKJX3-CD4alj-TTi-NTL2an-LVTzaj6-Ng-MPtx64-V7u-GDf-M9-S9-Hur.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"2a-Obo-R5x-JOh-Wr9a-VXI9q-Pe2-LJXTgr3el-Ar-Vlarj-M-1","id":"2a-Obo-R5x-JOh-Wr9a-VXI9q-Pe2-LJXTgr3el-Ar-Vlarj-M-1","name":"2a Obo R5x JOh Wr9a VXI9q Pe2 LJXTgr3el Ar Vlarj M 1","category":"Khung Viền","prompt":"2a-Obo-R5x-JOh-Wr9a-VXI9q-Pe2-LJXTgr3el-Ar-Vlarj-M-1","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R5x-JOh-Wr9a-VXI9q-Pe2-LJXTgr3el-Ar-Vlarj-M-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R5x-JOh-Wr9a-VXI9q-Pe2-LJXTgr3el-Ar-Vlarj-M-1.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R5x-JOh-Wr9a-VXI9q-Pe2-LJXTgr3el-Ar-Vlarj-M-1.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R5x-JOh-Wr9a-VXI9q-Pe2-LJXTgr3el-Ar-Vlarj-M-1.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R5x-JOh-Wr9a-VXI9q-Pe2-LJXTgr3el-Ar-Vlarj-M-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R5x-JOh-Wr9a-VXI9q-Pe2-LJXTgr3el-Ar-Vlarj-M-1.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R5x-JOh-Wr9a-VXI9q-Pe2-LJXTgr3el-Ar-Vlarj-M-1.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"2a-Obo-R9r-Jm-Snkzsux2vxzo2m-VOy-EVM5-TFU01-V4r2","id":"2a-Obo-R9r-Jm-Snkzsux2vxzo2m-VOy-EVM5-TFU01-V4r2","name":"2a Obo R9r Jm Snkzsux2vxzo2m VOy EVM5 TFU01 V4r2","category":"Khung Viền","prompt":"2a-Obo-R9r-Jm-Snkzsux2vxzo2m-VOy-EVM5-TFU01-V4r2","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jm-Snkzsux2vxzo2m-VOy-EVM5-TFU01-V4r2.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jm-Snkzsux2vxzo2m-VOy-EVM5-TFU01-V4r2.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jm-Snkzsux2vxzo2m-VOy-EVM5-TFU01-V4r2.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jm-Snkzsux2vxzo2m-VOy-EVM5-TFU01-V4r2.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jm-Snkzsux2vxzo2m-VOy-EVM5-TFU01-V4r2.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jm-Snkzsux2vxzo2m-VOy-EVM5-TFU01-V4r2.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jm-Snkzsux2vxzo2m-VOy-EVM5-TFU01-V4r2.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"2a-Obo-R9r-Jmf0-IWio-Ucl-NWd-Ez1m-EGMBi-WW8-Hn-Xc24","id":"2a-Obo-R9r-Jmf0-IWio-Ucl-NWd-Ez1m-EGMBi-WW8-Hn-Xc24","name":"2a Obo R9r Jmf0 IWio Ucl NWd Ez1m EGMBi WW8 Hn Xc24","category":"Khung Viền","prompt":"2a-Obo-R9r-Jmf0-IWio-Ucl-NWd-Ez1m-EGMBi-WW8-Hn-Xc24","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jmf0-IWio-Ucl-NWd-Ez1m-EGMBi-WW8-Hn-Xc24.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jmf0-IWio-Ucl-NWd-Ez1m-EGMBi-WW8-Hn-Xc24.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jmf0-IWio-Ucl-NWd-Ez1m-EGMBi-WW8-Hn-Xc24.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jmf0-IWio-Ucl-NWd-Ez1m-EGMBi-WW8-Hn-Xc24.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jmf0-IWio-Ucl-NWd-Ez1m-EGMBi-WW8-Hn-Xc24.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jmf0-IWio-Ucl-NWd-Ez1m-EGMBi-WW8-Hn-Xc24.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jmf0-IWio-Ucl-NWd-Ez1m-EGMBi-WW8-Hn-Xc24.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"2a-Obo-R9r-Jmq1r-PJKvy-N3j-LZt-Hc-Hdg9-Mq-Bcs9-Xsci","id":"2a-Obo-R9r-Jmq1r-PJKvy-N3j-LZt-Hc-Hdg9-Mq-Bcs9-Xsci","name":"2a Obo R9r Jmq1r PJKvy N3j LZt Hc Hdg9 Mq Bcs9 Xsci","category":"Khung Viền","prompt":"2a-Obo-R9r-Jmq1r-PJKvy-N3j-LZt-Hc-Hdg9-Mq-Bcs9-Xsci","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jmq1r-PJKvy-N3j-LZt-Hc-Hdg9-Mq-Bcs9-Xsci.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jmq1r-PJKvy-N3j-LZt-Hc-Hdg9-Mq-Bcs9-Xsci.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jmq1r-PJKvy-N3j-LZt-Hc-Hdg9-Mq-Bcs9-Xsci.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jmq1r-PJKvy-N3j-LZt-Hc-Hdg9-Mq-Bcs9-Xsci.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jmq1r-PJKvy-N3j-LZt-Hc-Hdg9-Mq-Bcs9-Xsci.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jmq1r-PJKvy-N3j-LZt-Hc-Hdg9-Mq-Bcs9-Xsci.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jmq1r-PJKvy-N3j-LZt-Hc-Hdg9-Mq-Bcs9-Xsci.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"2a-Obo-R9r-Jn3-Wg3-Dk5-P2m7-IMegj7-Qq-Bar0z-Ow-TNVg","id":"2a-Obo-R9r-Jn3-Wg3-Dk5-P2m7-IMegj7-Qq-Bar0z-Ow-TNVg","name":"2a Obo R9r Jn3 Wg3 Dk5 P2m7 IMegj7 Qq Bar0z Ow TNVg","category":"Khung Viền","prompt":"2a-Obo-R9r-Jn3-Wg3-Dk5-P2m7-IMegj7-Qq-Bar0z-Ow-TNVg","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jn3-Wg3-Dk5-P2m7-IMegj7-Qq-Bar0z-Ow-TNVg.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jn3-Wg3-Dk5-P2m7-IMegj7-Qq-Bar0z-Ow-TNVg.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jn3-Wg3-Dk5-P2m7-IMegj7-Qq-Bar0z-Ow-TNVg.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jn3-Wg3-Dk5-P2m7-IMegj7-Qq-Bar0z-Ow-TNVg.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jn3-Wg3-Dk5-P2m7-IMegj7-Qq-Bar0z-Ow-TNVg.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jn3-Wg3-Dk5-P2m7-IMegj7-Qq-Bar0z-Ow-TNVg.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jn3-Wg3-Dk5-P2m7-IMegj7-Qq-Bar0z-Ow-TNVg.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"2a-Obo-RA5-NBRA63k-AZT8x-Nt5pvgjsd-Lxuw-Ga-OQCq8","id":"2a-Obo-RA5-NBRA63k-AZT8x-Nt5pvgjsd-Lxuw-Ga-OQCq8","name":"2a Obo RA5 NBRA63k AZT8x Nt5pvgjsd Lxuw Ga OQCq8","category":"Khung Viền","prompt":"2a-Obo-RA5-NBRA63k-AZT8x-Nt5pvgjsd-Lxuw-Ga-OQCq8","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBRA63k-AZT8x-Nt5pvgjsd-Lxuw-Ga-OQCq8.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBRA63k-AZT8x-Nt5pvgjsd-Lxuw-Ga-OQCq8.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBRA63k-AZT8x-Nt5pvgjsd-Lxuw-Ga-OQCq8.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBRA63k-AZT8x-Nt5pvgjsd-Lxuw-Ga-OQCq8.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBRA63k-AZT8x-Nt5pvgjsd-Lxuw-Ga-OQCq8.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBRA63k-AZT8x-Nt5pvgjsd-Lxuw-Ga-OQCq8.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBRA63k-AZT8x-Nt5pvgjsd-Lxuw-Ga-OQCq8.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"2a-Obo-RA5-NBT0-Qfzz-EEDw3j-Jk-X3-Sxr-DH5wb0pxpq4","id":"2a-Obo-RA5-NBT0-Qfzz-EEDw3j-Jk-X3-Sxr-DH5wb0pxpq4","name":"2a Obo RA5 NBT0 Qfzz EEDw3j Jk X3 Sxr DH5wb0pxpq4","category":"Khung Viền","prompt":"2a-Obo-RA5-NBT0-Qfzz-EEDw3j-Jk-X3-Sxr-DH5wb0pxpq4","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBT0-Qfzz-EEDw3j-Jk-X3-Sxr-DH5wb0pxpq4.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBT0-Qfzz-EEDw3j-Jk-X3-Sxr-DH5wb0pxpq4.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBT0-Qfzz-EEDw3j-Jk-X3-Sxr-DH5wb0pxpq4.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBT0-Qfzz-EEDw3j-Jk-X3-Sxr-DH5wb0pxpq4.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBT0-Qfzz-EEDw3j-Jk-X3-Sxr-DH5wb0pxpq4.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBT0-Qfzz-EEDw3j-Jk-X3-Sxr-DH5wb0pxpq4.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBT0-Qfzz-EEDw3j-Jk-X3-Sxr-DH5wb0pxpq4.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"2a-Obo-RA5-NBd-Mdaa472y-Mui-Ickpq-BGa-JFgz-U7-MUoi","id":"2a-Obo-RA5-NBd-Mdaa472y-Mui-Ickpq-BGa-JFgz-U7-MUoi","name":"2a Obo RA5 NBd Mdaa472y Mui Ickpq BGa JFgz U7 MUoi","category":"Khung Viền","prompt":"2a-Obo-RA5-NBd-Mdaa472y-Mui-Ickpq-BGa-JFgz-U7-MUoi","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBd-Mdaa472y-Mui-Ickpq-BGa-JFgz-U7-MUoi.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBd-Mdaa472y-Mui-Ickpq-BGa-JFgz-U7-MUoi.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBd-Mdaa472y-Mui-Ickpq-BGa-JFgz-U7-MUoi.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBd-Mdaa472y-Mui-Ickpq-BGa-JFgz-U7-MUoi.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBd-Mdaa472y-Mui-Ickpq-BGa-JFgz-U7-MUoi.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBd-Mdaa472y-Mui-Ickpq-BGa-JFgz-U7-MUoi.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBd-Mdaa472y-Mui-Ickpq-BGa-JFgz-U7-MUoi.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"2a-Obo-RA5-NBd-Mdaa472y-Mui-OS6-Iwyv-SH9-SEDNJCCm","id":"2a-Obo-RA5-NBd-Mdaa472y-Mui-OS6-Iwyv-SH9-SEDNJCCm","name":"2a Obo RA5 NBd Mdaa472y Mui OS6 Iwyv SH9 SEDNJCCm","category":"Khung Viền","prompt":"2a-Obo-RA5-NBd-Mdaa472y-Mui-OS6-Iwyv-SH9-SEDNJCCm","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBd-Mdaa472y-Mui-OS6-Iwyv-SH9-SEDNJCCm.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBd-Mdaa472y-Mui-OS6-Iwyv-SH9-SEDNJCCm.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBd-Mdaa472y-Mui-OS6-Iwyv-SH9-SEDNJCCm.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBd-Mdaa472y-Mui-OS6-Iwyv-SH9-SEDNJCCm.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBd-Mdaa472y-Mui-OS6-Iwyv-SH9-SEDNJCCm.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBd-Mdaa472y-Mui-OS6-Iwyv-SH9-SEDNJCCm.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBd-Mdaa472y-Mui-OS6-Iwyv-SH9-SEDNJCCm.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"2a-Obo-RA5-NBhien68z5z-Zc8-BIa8ze0vp-Lw5-X92f-BI","id":"2a-Obo-RA5-NBhien68z5z-Zc8-BIa8ze0vp-Lw5-X92f-BI","name":"2a Obo RA5 NBhien68z5z Zc8 BIa8ze0vp Lw5 X92f BI","category":"Khung Viền","prompt":"2a-Obo-RA5-NBhien68z5z-Zc8-BIa8ze0vp-Lw5-X92f-BI","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBhien68z5z-Zc8-BIa8ze0vp-Lw5-X92f-BI.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBhien68z5z-Zc8-BIa8ze0vp-Lw5-X92f-BI.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBhien68z5z-Zc8-BIa8ze0vp-Lw5-X92f-BI.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBhien68z5z-Zc8-BIa8ze0vp-Lw5-X92f-BI.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBhien68z5z-Zc8-BIa8ze0vp-Lw5-X92f-BI.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBhien68z5z-Zc8-BIa8ze0vp-Lw5-X92f-BI.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBhien68z5z-Zc8-BIa8ze0vp-Lw5-X92f-BI.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"2a-Obo-RB6b1l-JJ7q-PDQF6t-Qo7-Erft-ZLm-Fi-Bcpkt-UW-1","id":"2a-Obo-RB6b1l-JJ7q-PDQF6t-Qo7-Erft-ZLm-Fi-Bcpkt-UW-1","name":"2a Obo RB6b1l JJ7q PDQF6t Qo7 Erft ZLm Fi Bcpkt UW 1","category":"Khung Viền","prompt":"2a-Obo-RB6b1l-JJ7q-PDQF6t-Qo7-Erft-ZLm-Fi-Bcpkt-UW-1","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RB6b1l-JJ7q-PDQF6t-Qo7-Erft-ZLm-Fi-Bcpkt-UW-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RB6b1l-JJ7q-PDQF6t-Qo7-Erft-ZLm-Fi-Bcpkt-UW-1.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RB6b1l-JJ7q-PDQF6t-Qo7-Erft-ZLm-Fi-Bcpkt-UW-1.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RB6b1l-JJ7q-PDQF6t-Qo7-Erft-ZLm-Fi-Bcpkt-UW-1.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RB6b1l-JJ7q-PDQF6t-Qo7-Erft-ZLm-Fi-Bcpkt-UW-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RB6b1l-JJ7q-PDQF6t-Qo7-Erft-ZLm-Fi-Bcpkt-UW-1.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RB6b1l-JJ7q-PDQF6t-Qo7-Erft-ZLm-Fi-Bcpkt-UW-1.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"2a-Obo-RBd-Wuz-KPe-KPl-T4-Boec3-B6tc4-QAMTg-YUPd2-G","id":"2a-Obo-RBd-Wuz-KPe-KPl-T4-Boec3-B6tc4-QAMTg-YUPd2-G","name":"2a Obo RBd Wuz KPe KPl T4 Boec3 B6tc4 QAMTg YUPd2 G","category":"Khung Viền","prompt":"2a-Obo-RBd-Wuz-KPe-KPl-T4-Boec3-B6tc4-QAMTg-YUPd2-G","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RBd-Wuz-KPe-KPl-T4-Boec3-B6tc4-QAMTg-YUPd2-G.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RBd-Wuz-KPe-KPl-T4-Boec3-B6tc4-QAMTg-YUPd2-G.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RBd-Wuz-KPe-KPl-T4-Boec3-B6tc4-QAMTg-YUPd2-G.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RBd-Wuz-KPe-KPl-T4-Boec3-B6tc4-QAMTg-YUPd2-G.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RBd-Wuz-KPe-KPl-T4-Boec3-B6tc4-QAMTg-YUPd2-G.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RBd-Wuz-KPe-KPl-T4-Boec3-B6tc4-QAMTg-YUPd2-G.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RBd-Wuz-KPe-KPl-T4-Boec3-B6tc4-QAMTg-YUPd2-G.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"2a-Obo-RBd-Wuz5oig8k-Dp2kd-P6-T5k7o7-Du0tg-UQHTc","id":"2a-Obo-RBd-Wuz5oig8k-Dp2kd-P6-T5k7o7-Du0tg-UQHTc","name":"2a Obo RBd Wuz5oig8k Dp2kd P6 T5k7o7 Du0tg UQHTc","category":"Khung Viền","prompt":"2a-Obo-RBd-Wuz5oig8k-Dp2kd-P6-T5k7o7-Du0tg-UQHTc","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RBd-Wuz5oig8k-Dp2kd-P6-T5k7o7-Du0tg-UQHTc.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RBd-Wuz5oig8k-Dp2kd-P6-T5k7o7-Du0tg-UQHTc.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RBd-Wuz5oig8k-Dp2kd-P6-T5k7o7-Du0tg-UQHTc.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RBd-Wuz5oig8k-Dp2kd-P6-T5k7o7-Du0tg-UQHTc.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RBd-Wuz5oig8k-Dp2kd-P6-T5k7o7-Du0tg-UQHTc.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RBd-Wuz5oig8k-Dp2kd-P6-T5k7o7-Du0tg-UQHTc.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RBd-Wuz5oig8k-Dp2kd-P6-T5k7o7-Du0tg-UQHTc.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"2a-Obo-RCy9xht-EP7-Mq4m-OYa-Lv-PMEML0-GZi-Ef5-Qeh-M","id":"2a-Obo-RCy9xht-EP7-Mq4m-OYa-Lv-PMEML0-GZi-Ef5-Qeh-M","name":"2a Obo RCy9xht EP7 Mq4m OYa Lv PMEML0 GZi Ef5 Qeh M","category":"Khung Viền","prompt":"2a-Obo-RCy9xht-EP7-Mq4m-OYa-Lv-PMEML0-GZi-Ef5-Qeh-M","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RCy9xht-EP7-Mq4m-OYa-Lv-PMEML0-GZi-Ef5-Qeh-M.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RCy9xht-EP7-Mq4m-OYa-Lv-PMEML0-GZi-Ef5-Qeh-M.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RCy9xht-EP7-Mq4m-OYa-Lv-PMEML0-GZi-Ef5-Qeh-M.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RCy9xht-EP7-Mq4m-OYa-Lv-PMEML0-GZi-Ef5-Qeh-M.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RCy9xht-EP7-Mq4m-OYa-Lv-PMEML0-GZi-Ef5-Qeh-M.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RCy9xht-EP7-Mq4m-OYa-Lv-PMEML0-GZi-Ef5-Qeh-M.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RCy9xht-EP7-Mq4m-OYa-Lv-PMEML0-GZi-Ef5-Qeh-M.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"3ce9ab73-5c96-4b78-b9a1-b0117a68a33d","id":"3ce9ab73-5c96-4b78-b9a1-b0117a68a33d","name":"3ce9ab73 5c96 4b78 b9a1 b0117a68a33d","category":"Khung Viền","prompt":"3ce9ab73-5c96-4b78-b9a1-b0117a68a33d","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/3ce9ab73-5c96-4b78-b9a1-b0117a68a33d.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/3ce9ab73-5c96-4b78-b9a1-b0117a68a33d.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/3ce9ab73-5c96-4b78-b9a1-b0117a68a33d.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/3ce9ab73-5c96-4b78-b9a1-b0117a68a33d.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/3ce9ab73-5c96-4b78-b9a1-b0117a68a33d.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/3ce9ab73-5c96-4b78-b9a1-b0117a68a33d.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/3ce9ab73-5c96-4b78-b9a1-b0117a68a33d.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"Cristiano-Ronaldo-1","id":"Cristiano-Ronaldo-1","name":"Cristiano Ronaldo 1","category":"Khung Viền","prompt":"Cristiano-Ronaldo-1","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Cristiano-Ronaldo-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Cristiano-Ronaldo-1.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Cristiano-Ronaldo-1.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Cristiano-Ronaldo-1.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Cristiano-Ronaldo-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Cristiano-Ronaldo-1.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Cristiano-Ronaldo-1.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"DORAEMON-1","id":"DORAEMON-1","name":"DORAEMON 1","category":"Khung Viền","prompt":"DORAEMON-1","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/DORAEMON-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/DORAEMON-1.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/DORAEMON-1.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/DORAEMON-1.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/DORAEMON-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/DORAEMON-1.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/DORAEMON-1.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"HONGNHU","id":"HONGNHU","name":"HONGNHU","category":"Khung Viền","prompt":"HONGNHU","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/HONGNHU.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/HONGNHU.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/HONGNHU.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/HONGNHU.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/HONGNHU.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/HONGNHU.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/HONGNHU.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"MIU-BABIE-2","id":"MIU-BABIE-2","name":"MIU BABIE 2","category":"Khung Viền","prompt":"MIU-BABIE-2","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/MIU-BABIE-2.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/MIU-BABIE-2.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/MIU-BABIE-2.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/MIU-BABIE-2.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/MIU-BABIE-2.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/MIU-BABIE-2.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/MIU-BABIE-2.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"Shin-chan-1","id":"Shin-chan-1","name":"Shin chan 1","category":"Khung Viền","prompt":"Shin-chan-1","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Shin-chan-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Shin-chan-1.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Shin-chan-1.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Shin-chan-1.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Shin-chan-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Shin-chan-1.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Shin-chan-1.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"Tom-And-jerry-1","id":"Tom-And-jerry-1","name":"Tom And jerry 1","category":"Khung Viền","prompt":"Tom-And-jerry-1","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Tom-And-jerry-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Tom-And-jerry-1.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Tom-And-jerry-1.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Tom-And-jerry-1.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Tom-And-jerry-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Tom-And-jerry-1.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Tom-And-jerry-1.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"a2c7d720-f81f-4b0b-ab64-c59f99f967ed","id":"a2c7d720-f81f-4b0b-ab64-c59f99f967ed","name":"a2c7d720 f81f 4b0b ab64 c59f99f967ed","category":"Khung Viền","prompt":"a2c7d720-f81f-4b0b-ab64-c59f99f967ed","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/a2c7d720-f81f-4b0b-ab64-c59f99f967ed.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/a2c7d720-f81f-4b0b-ab64-c59f99f967ed.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/a2c7d720-f81f-4b0b-ab64-c59f99f967ed.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/a2c7d720-f81f-4b0b-ab64-c59f99f967ed.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/a2c7d720-f81f-4b0b-ab64-c59f99f967ed.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/a2c7d720-f81f-4b0b-ab64-c59f99f967ed.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/a2c7d720-f81f-4b0b-ab64-c59f99f967ed.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"anh-7-red-madrid-1","id":"anh-7-red-madrid-1","name":"anh 7 red madrid 1","category":"Khung Viền","prompt":"anh-7-red-madrid-1","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/anh-7-red-madrid-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/anh-7-red-madrid-1.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/anh-7-red-madrid-1.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/anh-7-red-madrid-1.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/anh-7-red-madrid-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/anh-7-red-madrid-1.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/anh-7-red-madrid-1.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"ben-10-1","id":"ben-10-1","name":"ben 10 1","category":"Khung Viền","prompt":"ben-10-1","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/ben-10-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/ben-10-1.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/ben-10-1.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/ben-10-1.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/ben-10-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/ben-10-1.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/ben-10-1.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"frame_ba_khi","id":"frame_ba_khi","name":"frame ba khi","category":"Khung Viền","prompt":"frame_ba_khi","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/frame_ba_khi.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/frame_ba_khi.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/frame_ba_khi.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/frame_ba_khi.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/frame_ba_khi.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/frame_ba_khi.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/frame_ba_khi.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"hello-kitty-sieeu-cute-1","id":"hello-kitty-sieeu-cute-1","name":"hello kitty sieeu cute 1","category":"Khung Viền","prompt":"hello-kitty-sieeu-cute-1","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/hello-kitty-sieeu-cute-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/hello-kitty-sieeu-cute-1.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/hello-kitty-sieeu-cute-1.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/hello-kitty-sieeu-cute-1.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/hello-kitty-sieeu-cute-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/hello-kitty-sieeu-cute-1.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/hello-kitty-sieeu-cute-1.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"hom_nay_an_gi","id":"hom_nay_an_gi","name":"hom nay an gi","category":"Khung Viền","prompt":"hom_nay_an_gi","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/hom_nay_an_gi.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/hom_nay_an_gi.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/hom_nay_an_gi.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/hom_nay_an_gi.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/hom_nay_an_gi.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/hom_nay_an_gi.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/hom_nay_an_gi.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"ig","id":"ig","name":"ig","category":"Khung Viền","prompt":"ig","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/ig.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/ig.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/ig.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/ig.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/ig.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/ig.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/ig.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"khung-ins","id":"khung-ins","name":"khung ins","category":"Khung Viền","prompt":"khung-ins","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung-ins.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung-ins.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung-ins.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung-ins.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung-ins.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung-ins.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung-ins.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"khung_anh_o_kitty_v_sao","id":"khung_anh_o_kitty_v_sao","name":"khung anh o kitty v sao","category":"Khung Viền","prompt":"khung_anh_o_kitty_v_sao","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_anh_o_kitty_v_sao.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_anh_o_kitty_v_sao.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_anh_o_kitty_v_sao.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_anh_o_kitty_v_sao.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_anh_o_kitty_v_sao.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_anh_o_kitty_v_sao.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_anh_o_kitty_v_sao.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"khung_doraemon_shinchan_kitty","id":"khung_doraemon_shinchan_kitty","name":"khung doraemon shinchan kitty","category":"Khung Viền","prompt":"khung_doraemon_shinchan_kitty","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_doraemon_shinchan_kitty.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_doraemon_shinchan_kitty.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_doraemon_shinchan_kitty.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_doraemon_shinchan_kitty.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_doraemon_shinchan_kitty.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_doraemon_shinchan_kitty.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_doraemon_shinchan_kitty.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"khung_hello_kitty_h_ng_pastel","id":"khung_hello_kitty_h_ng_pastel","name":"khung hello kitty h ng pastel","category":"Khung Viền","prompt":"khung_hello_kitty_h_ng_pastel","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_hello_kitty_h_ng_pastel.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_hello_kitty_h_ng_pastel.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_hello_kitty_h_ng_pastel.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_hello_kitty_h_ng_pastel.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_hello_kitty_h_ng_pastel.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_hello_kitty_h_ng_pastel.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_hello_kitty_h_ng_pastel.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"khung_hello_kitty_pastel_ng_t_ng_o","id":"khung_hello_kitty_pastel_ng_t_ng_o","name":"khung hello kitty pastel ng t ng o","category":"Khung Viền","prompt":"khung_hello_kitty_pastel_ng_t_ng_o","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_hello_kitty_pastel_ng_t_ng_o.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_hello_kitty_pastel_ng_t_ng_o.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_hello_kitty_pastel_ng_t_ng_o.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_hello_kitty_pastel_ng_t_ng_o.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_hello_kitty_pastel_ng_t_ng_o.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_hello_kitty_pastel_ng_t_ng_o.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_hello_kitty_pastel_ng_t_ng_o.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"khung_kh_ng_gian_xanh_pastel","id":"khung_kh_ng_gian_xanh_pastel","name":"khung kh ng gian xanh pastel","category":"Khung Viền","prompt":"khung_kh_ng_gian_xanh_pastel","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_kh_ng_gian_xanh_pastel.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_kh_ng_gian_xanh_pastel.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_kh_ng_gian_xanh_pastel.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_kh_ng_gian_xanh_pastel.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_kh_ng_gian_xanh_pastel.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_kh_ng_gian_xanh_pastel.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_kh_ng_gian_xanh_pastel.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"khung_nh_hoa_pastel_vi_n_xanh_m_nh","id":"khung_nh_hoa_pastel_vi_n_xanh_m_nh","name":"khung nh hoa pastel vi n xanh m nh","category":"Khung Viền","prompt":"khung_nh_hoa_pastel_vi_n_xanh_m_nh","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_hoa_pastel_vi_n_xanh_m_nh.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_hoa_pastel_vi_n_xanh_m_nh.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_hoa_pastel_vi_n_xanh_m_nh.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_hoa_pastel_vi_n_xanh_m_nh.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_hoa_pastel_vi_n_xanh_m_nh.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_hoa_pastel_vi_n_xanh_m_nh.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_hoa_pastel_vi_n_xanh_m_nh.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"khung_nh_n_pastel_vi_n_ren","id":"khung_nh_n_pastel_vi_n_ren","name":"khung nh n pastel vi n ren","category":"Khung Viền","prompt":"khung_nh_n_pastel_vi_n_ren","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_n_pastel_vi_n_ren.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_n_pastel_vi_n_ren.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_n_pastel_vi_n_ren.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_n_pastel_vi_n_ren.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_n_pastel_vi_n_ren.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_n_pastel_vi_n_ren.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_n_pastel_vi_n_ren.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"khung_nh_pastel_vi_n_s_h_i_c_u","id":"khung_nh_pastel_vi_n_s_h_i_c_u","name":"khung nh pastel vi n s h i c u","category":"Khung Viền","prompt":"khung_nh_pastel_vi_n_s_h_i_c_u","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_pastel_vi_n_s_h_i_c_u.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_pastel_vi_n_s_h_i_c_u.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_pastel_vi_n_s_h_i_c_u.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_pastel_vi_n_s_h_i_c_u.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_pastel_vi_n_s_h_i_c_u.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_pastel_vi_n_s_h_i_c_u.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_pastel_vi_n_s_h_i_c_u.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"khung_nh_shin_chan_vi_n_m_nh","id":"khung_nh_shin_chan_vi_n_m_nh","name":"khung nh shin chan vi n m nh","category":"Khung Viền","prompt":"khung_nh_shin_chan_vi_n_m_nh","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_shin_chan_vi_n_m_nh.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_shin_chan_vi_n_m_nh.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_shin_chan_vi_n_m_nh.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_shin_chan_vi_n_m_nh.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_shin_chan_vi_n_m_nh.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_shin_chan_vi_n_m_nh.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_shin_chan_vi_n_m_nh.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"khung_nh_vu_ng_m_ng_nh_n_b_c","id":"khung_nh_vu_ng_m_ng_nh_n_b_c","name":"khung nh vu ng m ng nh n b c","category":"Khung Viền","prompt":"khung_nh_vu_ng_m_ng_nh_n_b_c","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_vu_ng_m_ng_nh_n_b_c.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_vu_ng_m_ng_nh_n_b_c.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_vu_ng_m_ng_nh_n_b_c.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_vu_ng_m_ng_nh_n_b_c.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_vu_ng_m_ng_nh_n_b_c.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_vu_ng_m_ng_nh_n_b_c.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_vu_ng_m_ng_nh_n_b_c.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"khung_vu_ng_ng_i_sao_h_ng_pastel","id":"khung_vu_ng_ng_i_sao_h_ng_pastel","name":"khung vu ng ng i sao h ng pastel","category":"Khung Viền","prompt":"khung_vu_ng_ng_i_sao_h_ng_pastel","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_vu_ng_ng_i_sao_h_ng_pastel.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_vu_ng_ng_i_sao_h_ng_pastel.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_vu_ng_ng_i_sao_h_ng_pastel.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_vu_ng_ng_i_sao_h_ng_pastel.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_vu_ng_ng_i_sao_h_ng_pastel.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_vu_ng_ng_i_sao_h_ng_pastel.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_vu_ng_ng_i_sao_h_ng_pastel.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"khung_xanh_v_tay_sao_v_ng","id":"khung_xanh_v_tay_sao_v_ng","name":"khung xanh v tay sao v ng","category":"Khung Viền","prompt":"khung_xanh_v_tay_sao_v_ng","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_xanh_v_tay_sao_v_ng.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_xanh_v_tay_sao_v_ng.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_xanh_v_tay_sao_v_ng.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_xanh_v_tay_sao_v_ng.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_xanh_v_tay_sao_v_ng.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_xanh_v_tay_sao_v_ng.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_xanh_v_tay_sao_v_ng.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kitty-1","id":"kitty-1","name":"kitty 1","category":"Khung Viền","prompt":"kitty-1","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/kitty-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/kitty-1.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/kitty-1.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/kitty-1.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/kitty-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/kitty-1.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/kitty-1.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"melody-1","id":"melody-1","name":"melody 1","category":"Khung Viền","prompt":"melody-1","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/melody-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/melody-1.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/melody-1.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/melody-1.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/melody-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/melody-1.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/melody-1.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_ech_xanh","id":"pb_ech_xanh","name":"ech xanh","category":"Khung Viền","prompt":"pb_ech_xanh","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_ech_xanh.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_ech_xanh.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_ech_xanh.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_ech_xanh.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_ech_xanh.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_ech_xanh.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_ech_xanh.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_galaxy","id":"pb_galaxy","name":"galaxy","category":"Khung Viền","prompt":"pb_galaxy","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_galaxy.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_galaxy.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_galaxy.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_galaxy.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_galaxy.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_galaxy.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_galaxy.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_single_denim_ripped","id":"pb_single_denim_ripped","name":"single denim ripped","category":"Khung Viền","prompt":"pb_single_denim_ripped","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_denim_ripped.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_denim_ripped.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_denim_ripped.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_denim_ripped.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_denim_ripped.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_denim_ripped.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_denim_ripped.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_single_film_nostalgia","id":"pb_single_film_nostalgia","name":"single film nostalgia","category":"Khung Viền","prompt":"pb_single_film_nostalgia","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_film_nostalgia.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_film_nostalgia.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_film_nostalgia.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_film_nostalgia.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_film_nostalgia.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_film_nostalgia.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_film_nostalgia.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_single_y2k_silver_holo","id":"pb_single_y2k_silver_holo","name":"single y2k silver holo","category":"Khung Viền","prompt":"pb_single_y2k_silver_holo","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_y2k_silver_holo.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_y2k_silver_holo.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_y2k_silver_holo.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_y2k_silver_holo.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_y2k_silver_holo.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_y2k_silver_holo.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_y2k_silver_holo.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_strawberry","id":"pb_strawberry","name":"strawberry","category":"Khung Viền","prompt":"pb_strawberry","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_strawberry.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_strawberry.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_strawberry.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_strawberry.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_strawberry.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_strawberry.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_strawberry.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_trung_bac_thao","id":"pb_trung_bac_thao","name":"trung bac thao","category":"Khung Viền","prompt":"pb_trung_bac_thao","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_trung_bac_thao.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_trung_bac_thao.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_trung_bac_thao.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_trung_bac_thao.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_trung_bac_thao.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_trung_bac_thao.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_trung_bac_thao.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_vien_hello_kitty","id":"pb_vien_hello_kitty","name":"vien hello kitty","category":"Khung Viền","prompt":"pb_vien_hello_kitty","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_vien_hello_kitty.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_vien_hello_kitty.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_vien_hello_kitty.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_vien_hello_kitty.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_vien_hello_kitty.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_vien_hello_kitty.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_vien_hello_kitty.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_vintage","id":"pb_vintage","name":"vintage","category":"Khung Viền","prompt":"pb_vintage","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_vintage.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_vintage.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_vintage.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_vintage.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_vintage.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_vintage.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_vintage.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"realmadrid-1","id":"realmadrid-1","name":"realmadrid 1","category":"Khung Viền","prompt":"realmadrid-1","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/realmadrid-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/realmadrid-1.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/realmadrid-1.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/realmadrid-1.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/realmadrid-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/realmadrid-1.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/realmadrid-1.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"sao-b-ng-1","id":"sao-b-ng-1","name":"sao b ng 1","category":"Khung Viền","prompt":"sao-b-ng-1","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/sao-b-ng-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/sao-b-ng-1.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/sao-b-ng-1.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/sao-b-ng-1.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/sao-b-ng-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/sao-b-ng-1.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/sao-b-ng-1.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"th-ch-lofi-chill","id":"th-ch-lofi-chill","name":"th ch lofi chill","category":"Khung Viền","prompt":"th-ch-lofi-chill","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/th-ch-lofi-chill.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/th-ch-lofi-chill.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/th-ch-lofi-chill.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/th-ch-lofi-chill.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/th-ch-lofi-chill.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/th-ch-lofi-chill.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/th-ch-lofi-chill.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"transparent-frame-final","id":"transparent-frame-final","name":"transparent frame final","category":"Khung Viền","prompt":"transparent-frame-final","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/transparent-frame-final.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/transparent-frame-final.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/transparent-frame-final.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/transparent-frame-final.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/transparent-frame-final.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/transparent-frame-final.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/transparent-frame-final.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"stk_gojo_satoru","id":"stk_gojo_satoru","name":"gojo satoru","category":"Sticker","prompt":"stk_gojo_satoru","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_gojo_satoru.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_gojo_satoru.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_gojo_satoru.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_gojo_satoru.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_gojo_satoru.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_gojo_satoru.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_gojo_satoru.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"stk_jollibee","id":"stk_jollibee","name":"jollibee","category":"Sticker","prompt":"stk_jollibee","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_jollibee.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_jollibee.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_jollibee.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_jollibee.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_jollibee.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_jollibee.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_jollibee.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"stk_mu_ngu_khoc","id":"stk_mu_ngu_khoc","name":"mu ngu khoc","category":"Sticker","prompt":"stk_mu_ngu_khoc","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_mu_ngu_khoc.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_mu_ngu_khoc.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_mu_ngu_khoc.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_mu_ngu_khoc.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_mu_ngu_khoc.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_mu_ngu_khoc.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_mu_ngu_khoc.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"stk_nak_ve_than","id":"stk_nak_ve_than","name":"nak ve than","category":"Sticker","prompt":"stk_nak_ve_than","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_nak_ve_than.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_nak_ve_than.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_nak_ve_than.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_nak_ve_than.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_nak_ve_than.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_nak_ve_than.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_nak_ve_than.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"stk_shopee_food","id":"stk_shopee_food","name":"shopee food","category":"Sticker","prompt":"stk_shopee_food","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_shopee_food.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_shopee_food.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_shopee_food.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_shopee_food.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_shopee_food.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_shopee_food.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_shopee_food.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"stk_tai_tho","id":"stk_tai_tho","name":"tai tho","category":"Sticker","prompt":"stk_tai_tho","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_tai_tho.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_tai_tho.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_tai_tho.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_tai_tho.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_tai_tho.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_tai_tho.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_tai_tho.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true}],"filters":[{"uid":"pb_cortis_4cut","id":"pb_cortis_4cut","name":"cortis 4cut","category":"Photobooth 4 Ô","prompt":"pb_cortis_4cut","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_4cut.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_4cut.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_4cut.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_4cut.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_4cut.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_4cut.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_4cut.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_cortis_v1","id":"pb_cortis_v1","name":"cortis v1","category":"Photobooth 4 Ô","prompt":"pb_cortis_v1","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_v1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_v1.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_v1.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_v1.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_v1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_v1.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_v1.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_cortis_v2","id":"pb_cortis_v2","name":"cortis v2","category":"Photobooth 4 Ô","prompt":"pb_cortis_v2","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_v2.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_v2.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_v2.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_v2.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_v2.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_v2.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_cortis_v2.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_denim_ripped_2x2","id":"pb_denim_ripped_2x2","name":"denim ripped 2x2","category":"Photobooth 4 Ô","prompt":"pb_denim_ripped_2x2","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_denim_ripped_2x2.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_denim_ripped_2x2.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_denim_ripped_2x2.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_denim_ripped_2x2.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_denim_ripped_2x2.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_denim_ripped_2x2.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_denim_ripped_2x2.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_holo_4cut","id":"pb_holo_4cut","name":"holo 4cut","category":"Photobooth 4 Ô","prompt":"pb_holo_4cut","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_holo_4cut.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_holo_4cut.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_holo_4cut.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_holo_4cut.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_holo_4cut.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_holo_4cut.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_holo_4cut.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_meo_dang_yeu_4cut","id":"pb_meo_dang_yeu_4cut","name":"meo dang yeu 4cut","category":"Photobooth 4 Ô","prompt":"pb_meo_dang_yeu_4cut","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_meo_dang_yeu_4cut.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_meo_dang_yeu_4cut.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_meo_dang_yeu_4cut.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_meo_dang_yeu_4cut.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_meo_dang_yeu_4cut.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_meo_dang_yeu_4cut.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_meo_dang_yeu_4cut.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_photobooth_hello_kitty","id":"pb_photobooth_hello_kitty","name":"photobooth hello kitty","category":"Photobooth 4 Ô","prompt":"pb_photobooth_hello_kitty","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_photobooth_hello_kitty.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_photobooth_hello_kitty.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_photobooth_hello_kitty.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_photobooth_hello_kitty.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_photobooth_hello_kitty.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_photobooth_hello_kitty.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_photobooth_hello_kitty.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_ripped_paper_4cut","id":"pb_ripped_paper_4cut","name":"ripped paper 4cut","category":"Photobooth 4 Ô","prompt":"pb_ripped_paper_4cut","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_ripped_paper_4cut.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_ripped_paper_4cut.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_ripped_paper_4cut.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_ripped_paper_4cut.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_ripped_paper_4cut.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_ripped_paper_4cut.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_ripped_paper_4cut.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_scrapbook_ripped_4cut","id":"pb_scrapbook_ripped_4cut","name":"scrapbook ripped 4cut","category":"Photobooth 4 Ô","prompt":"pb_scrapbook_ripped_4cut","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_scrapbook_ripped_4cut.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_scrapbook_ripped_4cut.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_scrapbook_ripped_4cut.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_scrapbook_ripped_4cut.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_scrapbook_ripped_4cut.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_scrapbook_ripped_4cut.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_scrapbook_ripped_4cut.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_shinchan_4cut","id":"pb_shinchan_4cut","name":"shinchan 4cut","category":"Photobooth 4 Ô","prompt":"pb_shinchan_4cut","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_shinchan_4cut.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_shinchan_4cut.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_shinchan_4cut.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_shinchan_4cut.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_shinchan_4cut.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_shinchan_4cut.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_shinchan_4cut.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_supperman_4cut","id":"pb_supperman_4cut","name":"supperman 4cut","category":"Photobooth 4 Ô","prompt":"pb_supperman_4cut","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_supperman_4cut.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_supperman_4cut.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_supperman_4cut.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_supperman_4cut.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_supperman_4cut.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_supperman_4cut.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_supperman_4cut.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"photobooth_4cut","id":"photobooth_4cut","name":"photobooth 4cut","category":"Photobooth 4 Ô","prompt":"photobooth_4cut","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/photobooth_4cut.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/photobooth_4cut.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/photobooth_4cut.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/photobooth_4cut.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/photobooth_4cut.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/photobooth_4cut.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/photobooth_4cut.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"photobooth_cute","id":"photobooth_cute","name":"photobooth cute","category":"Photobooth 4 Ô","prompt":"photobooth_cute","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/photobooth_cute.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/photobooth_cute.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/photobooth_cute.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/photobooth_cute.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/photobooth_cute.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/photobooth_cute.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/photobooth_cute.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"1-WUpuku-NFzo-MMY6-JQMi-TKJX3-CD4alj-TTi-NTL2an-LVTzaj6-Ng-MPtx64-V7u-GDf-M9-S9-Hur","id":"1-WUpuku-NFzo-MMY6-JQMi-TKJX3-CD4alj-TTi-NTL2an-LVTzaj6-Ng-MPtx64-V7u-GDf-M9-S9-Hur","name":"1 WUpuku NFzo MMY6 JQMi TKJX3 CD4alj TTi NTL2an LVTzaj6 Ng MPtx64 V7u GDf M9 S9 Hur","category":"Khung Viền","prompt":"1-WUpuku-NFzo-MMY6-JQMi-TKJX3-CD4alj-TTi-NTL2an-LVTzaj6-Ng-MPtx64-V7u-GDf-M9-S9-Hur","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/1-WUpuku-NFzo-MMY6-JQMi-TKJX3-CD4alj-TTi-NTL2an-LVTzaj6-Ng-MPtx64-V7u-GDf-M9-S9-Hur.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/1-WUpuku-NFzo-MMY6-JQMi-TKJX3-CD4alj-TTi-NTL2an-LVTzaj6-Ng-MPtx64-V7u-GDf-M9-S9-Hur.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/1-WUpuku-NFzo-MMY6-JQMi-TKJX3-CD4alj-TTi-NTL2an-LVTzaj6-Ng-MPtx64-V7u-GDf-M9-S9-Hur.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/1-WUpuku-NFzo-MMY6-JQMi-TKJX3-CD4alj-TTi-NTL2an-LVTzaj6-Ng-MPtx64-V7u-GDf-M9-S9-Hur.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/1-WUpuku-NFzo-MMY6-JQMi-TKJX3-CD4alj-TTi-NTL2an-LVTzaj6-Ng-MPtx64-V7u-GDf-M9-S9-Hur.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/1-WUpuku-NFzo-MMY6-JQMi-TKJX3-CD4alj-TTi-NTL2an-LVTzaj6-Ng-MPtx64-V7u-GDf-M9-S9-Hur.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/1-WUpuku-NFzo-MMY6-JQMi-TKJX3-CD4alj-TTi-NTL2an-LVTzaj6-Ng-MPtx64-V7u-GDf-M9-S9-Hur.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"2a-Obo-R5x-JOh-Wr9a-VXI9q-Pe2-LJXTgr3el-Ar-Vlarj-M-1","id":"2a-Obo-R5x-JOh-Wr9a-VXI9q-Pe2-LJXTgr3el-Ar-Vlarj-M-1","name":"2a Obo R5x JOh Wr9a VXI9q Pe2 LJXTgr3el Ar Vlarj M 1","category":"Khung Viền","prompt":"2a-Obo-R5x-JOh-Wr9a-VXI9q-Pe2-LJXTgr3el-Ar-Vlarj-M-1","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R5x-JOh-Wr9a-VXI9q-Pe2-LJXTgr3el-Ar-Vlarj-M-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R5x-JOh-Wr9a-VXI9q-Pe2-LJXTgr3el-Ar-Vlarj-M-1.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R5x-JOh-Wr9a-VXI9q-Pe2-LJXTgr3el-Ar-Vlarj-M-1.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R5x-JOh-Wr9a-VXI9q-Pe2-LJXTgr3el-Ar-Vlarj-M-1.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R5x-JOh-Wr9a-VXI9q-Pe2-LJXTgr3el-Ar-Vlarj-M-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R5x-JOh-Wr9a-VXI9q-Pe2-LJXTgr3el-Ar-Vlarj-M-1.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R5x-JOh-Wr9a-VXI9q-Pe2-LJXTgr3el-Ar-Vlarj-M-1.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"2a-Obo-R9r-Jm-Snkzsux2vxzo2m-VOy-EVM5-TFU01-V4r2","id":"2a-Obo-R9r-Jm-Snkzsux2vxzo2m-VOy-EVM5-TFU01-V4r2","name":"2a Obo R9r Jm Snkzsux2vxzo2m VOy EVM5 TFU01 V4r2","category":"Khung Viền","prompt":"2a-Obo-R9r-Jm-Snkzsux2vxzo2m-VOy-EVM5-TFU01-V4r2","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jm-Snkzsux2vxzo2m-VOy-EVM5-TFU01-V4r2.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jm-Snkzsux2vxzo2m-VOy-EVM5-TFU01-V4r2.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jm-Snkzsux2vxzo2m-VOy-EVM5-TFU01-V4r2.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jm-Snkzsux2vxzo2m-VOy-EVM5-TFU01-V4r2.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jm-Snkzsux2vxzo2m-VOy-EVM5-TFU01-V4r2.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jm-Snkzsux2vxzo2m-VOy-EVM5-TFU01-V4r2.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jm-Snkzsux2vxzo2m-VOy-EVM5-TFU01-V4r2.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"2a-Obo-R9r-Jmf0-IWio-Ucl-NWd-Ez1m-EGMBi-WW8-Hn-Xc24","id":"2a-Obo-R9r-Jmf0-IWio-Ucl-NWd-Ez1m-EGMBi-WW8-Hn-Xc24","name":"2a Obo R9r Jmf0 IWio Ucl NWd Ez1m EGMBi WW8 Hn Xc24","category":"Khung Viền","prompt":"2a-Obo-R9r-Jmf0-IWio-Ucl-NWd-Ez1m-EGMBi-WW8-Hn-Xc24","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jmf0-IWio-Ucl-NWd-Ez1m-EGMBi-WW8-Hn-Xc24.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jmf0-IWio-Ucl-NWd-Ez1m-EGMBi-WW8-Hn-Xc24.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jmf0-IWio-Ucl-NWd-Ez1m-EGMBi-WW8-Hn-Xc24.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jmf0-IWio-Ucl-NWd-Ez1m-EGMBi-WW8-Hn-Xc24.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jmf0-IWio-Ucl-NWd-Ez1m-EGMBi-WW8-Hn-Xc24.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jmf0-IWio-Ucl-NWd-Ez1m-EGMBi-WW8-Hn-Xc24.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jmf0-IWio-Ucl-NWd-Ez1m-EGMBi-WW8-Hn-Xc24.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"2a-Obo-R9r-Jmq1r-PJKvy-N3j-LZt-Hc-Hdg9-Mq-Bcs9-Xsci","id":"2a-Obo-R9r-Jmq1r-PJKvy-N3j-LZt-Hc-Hdg9-Mq-Bcs9-Xsci","name":"2a Obo R9r Jmq1r PJKvy N3j LZt Hc Hdg9 Mq Bcs9 Xsci","category":"Khung Viền","prompt":"2a-Obo-R9r-Jmq1r-PJKvy-N3j-LZt-Hc-Hdg9-Mq-Bcs9-Xsci","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jmq1r-PJKvy-N3j-LZt-Hc-Hdg9-Mq-Bcs9-Xsci.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jmq1r-PJKvy-N3j-LZt-Hc-Hdg9-Mq-Bcs9-Xsci.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jmq1r-PJKvy-N3j-LZt-Hc-Hdg9-Mq-Bcs9-Xsci.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jmq1r-PJKvy-N3j-LZt-Hc-Hdg9-Mq-Bcs9-Xsci.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jmq1r-PJKvy-N3j-LZt-Hc-Hdg9-Mq-Bcs9-Xsci.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jmq1r-PJKvy-N3j-LZt-Hc-Hdg9-Mq-Bcs9-Xsci.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jmq1r-PJKvy-N3j-LZt-Hc-Hdg9-Mq-Bcs9-Xsci.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"2a-Obo-R9r-Jn3-Wg3-Dk5-P2m7-IMegj7-Qq-Bar0z-Ow-TNVg","id":"2a-Obo-R9r-Jn3-Wg3-Dk5-P2m7-IMegj7-Qq-Bar0z-Ow-TNVg","name":"2a Obo R9r Jn3 Wg3 Dk5 P2m7 IMegj7 Qq Bar0z Ow TNVg","category":"Khung Viền","prompt":"2a-Obo-R9r-Jn3-Wg3-Dk5-P2m7-IMegj7-Qq-Bar0z-Ow-TNVg","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jn3-Wg3-Dk5-P2m7-IMegj7-Qq-Bar0z-Ow-TNVg.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jn3-Wg3-Dk5-P2m7-IMegj7-Qq-Bar0z-Ow-TNVg.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jn3-Wg3-Dk5-P2m7-IMegj7-Qq-Bar0z-Ow-TNVg.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jn3-Wg3-Dk5-P2m7-IMegj7-Qq-Bar0z-Ow-TNVg.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jn3-Wg3-Dk5-P2m7-IMegj7-Qq-Bar0z-Ow-TNVg.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jn3-Wg3-Dk5-P2m7-IMegj7-Qq-Bar0z-Ow-TNVg.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-R9r-Jn3-Wg3-Dk5-P2m7-IMegj7-Qq-Bar0z-Ow-TNVg.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"2a-Obo-RA5-NBRA63k-AZT8x-Nt5pvgjsd-Lxuw-Ga-OQCq8","id":"2a-Obo-RA5-NBRA63k-AZT8x-Nt5pvgjsd-Lxuw-Ga-OQCq8","name":"2a Obo RA5 NBRA63k AZT8x Nt5pvgjsd Lxuw Ga OQCq8","category":"Khung Viền","prompt":"2a-Obo-RA5-NBRA63k-AZT8x-Nt5pvgjsd-Lxuw-Ga-OQCq8","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBRA63k-AZT8x-Nt5pvgjsd-Lxuw-Ga-OQCq8.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBRA63k-AZT8x-Nt5pvgjsd-Lxuw-Ga-OQCq8.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBRA63k-AZT8x-Nt5pvgjsd-Lxuw-Ga-OQCq8.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBRA63k-AZT8x-Nt5pvgjsd-Lxuw-Ga-OQCq8.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBRA63k-AZT8x-Nt5pvgjsd-Lxuw-Ga-OQCq8.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBRA63k-AZT8x-Nt5pvgjsd-Lxuw-Ga-OQCq8.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBRA63k-AZT8x-Nt5pvgjsd-Lxuw-Ga-OQCq8.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"2a-Obo-RA5-NBT0-Qfzz-EEDw3j-Jk-X3-Sxr-DH5wb0pxpq4","id":"2a-Obo-RA5-NBT0-Qfzz-EEDw3j-Jk-X3-Sxr-DH5wb0pxpq4","name":"2a Obo RA5 NBT0 Qfzz EEDw3j Jk X3 Sxr DH5wb0pxpq4","category":"Khung Viền","prompt":"2a-Obo-RA5-NBT0-Qfzz-EEDw3j-Jk-X3-Sxr-DH5wb0pxpq4","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBT0-Qfzz-EEDw3j-Jk-X3-Sxr-DH5wb0pxpq4.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBT0-Qfzz-EEDw3j-Jk-X3-Sxr-DH5wb0pxpq4.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBT0-Qfzz-EEDw3j-Jk-X3-Sxr-DH5wb0pxpq4.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBT0-Qfzz-EEDw3j-Jk-X3-Sxr-DH5wb0pxpq4.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBT0-Qfzz-EEDw3j-Jk-X3-Sxr-DH5wb0pxpq4.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBT0-Qfzz-EEDw3j-Jk-X3-Sxr-DH5wb0pxpq4.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBT0-Qfzz-EEDw3j-Jk-X3-Sxr-DH5wb0pxpq4.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"2a-Obo-RA5-NBd-Mdaa472y-Mui-Ickpq-BGa-JFgz-U7-MUoi","id":"2a-Obo-RA5-NBd-Mdaa472y-Mui-Ickpq-BGa-JFgz-U7-MUoi","name":"2a Obo RA5 NBd Mdaa472y Mui Ickpq BGa JFgz U7 MUoi","category":"Khung Viền","prompt":"2a-Obo-RA5-NBd-Mdaa472y-Mui-Ickpq-BGa-JFgz-U7-MUoi","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBd-Mdaa472y-Mui-Ickpq-BGa-JFgz-U7-MUoi.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBd-Mdaa472y-Mui-Ickpq-BGa-JFgz-U7-MUoi.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBd-Mdaa472y-Mui-Ickpq-BGa-JFgz-U7-MUoi.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBd-Mdaa472y-Mui-Ickpq-BGa-JFgz-U7-MUoi.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBd-Mdaa472y-Mui-Ickpq-BGa-JFgz-U7-MUoi.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBd-Mdaa472y-Mui-Ickpq-BGa-JFgz-U7-MUoi.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBd-Mdaa472y-Mui-Ickpq-BGa-JFgz-U7-MUoi.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"2a-Obo-RA5-NBd-Mdaa472y-Mui-OS6-Iwyv-SH9-SEDNJCCm","id":"2a-Obo-RA5-NBd-Mdaa472y-Mui-OS6-Iwyv-SH9-SEDNJCCm","name":"2a Obo RA5 NBd Mdaa472y Mui OS6 Iwyv SH9 SEDNJCCm","category":"Khung Viền","prompt":"2a-Obo-RA5-NBd-Mdaa472y-Mui-OS6-Iwyv-SH9-SEDNJCCm","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBd-Mdaa472y-Mui-OS6-Iwyv-SH9-SEDNJCCm.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBd-Mdaa472y-Mui-OS6-Iwyv-SH9-SEDNJCCm.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBd-Mdaa472y-Mui-OS6-Iwyv-SH9-SEDNJCCm.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBd-Mdaa472y-Mui-OS6-Iwyv-SH9-SEDNJCCm.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBd-Mdaa472y-Mui-OS6-Iwyv-SH9-SEDNJCCm.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBd-Mdaa472y-Mui-OS6-Iwyv-SH9-SEDNJCCm.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBd-Mdaa472y-Mui-OS6-Iwyv-SH9-SEDNJCCm.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"2a-Obo-RA5-NBhien68z5z-Zc8-BIa8ze0vp-Lw5-X92f-BI","id":"2a-Obo-RA5-NBhien68z5z-Zc8-BIa8ze0vp-Lw5-X92f-BI","name":"2a Obo RA5 NBhien68z5z Zc8 BIa8ze0vp Lw5 X92f BI","category":"Khung Viền","prompt":"2a-Obo-RA5-NBhien68z5z-Zc8-BIa8ze0vp-Lw5-X92f-BI","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBhien68z5z-Zc8-BIa8ze0vp-Lw5-X92f-BI.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBhien68z5z-Zc8-BIa8ze0vp-Lw5-X92f-BI.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBhien68z5z-Zc8-BIa8ze0vp-Lw5-X92f-BI.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBhien68z5z-Zc8-BIa8ze0vp-Lw5-X92f-BI.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBhien68z5z-Zc8-BIa8ze0vp-Lw5-X92f-BI.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBhien68z5z-Zc8-BIa8ze0vp-Lw5-X92f-BI.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RA5-NBhien68z5z-Zc8-BIa8ze0vp-Lw5-X92f-BI.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"2a-Obo-RB6b1l-JJ7q-PDQF6t-Qo7-Erft-ZLm-Fi-Bcpkt-UW-1","id":"2a-Obo-RB6b1l-JJ7q-PDQF6t-Qo7-Erft-ZLm-Fi-Bcpkt-UW-1","name":"2a Obo RB6b1l JJ7q PDQF6t Qo7 Erft ZLm Fi Bcpkt UW 1","category":"Khung Viền","prompt":"2a-Obo-RB6b1l-JJ7q-PDQF6t-Qo7-Erft-ZLm-Fi-Bcpkt-UW-1","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RB6b1l-JJ7q-PDQF6t-Qo7-Erft-ZLm-Fi-Bcpkt-UW-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RB6b1l-JJ7q-PDQF6t-Qo7-Erft-ZLm-Fi-Bcpkt-UW-1.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RB6b1l-JJ7q-PDQF6t-Qo7-Erft-ZLm-Fi-Bcpkt-UW-1.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RB6b1l-JJ7q-PDQF6t-Qo7-Erft-ZLm-Fi-Bcpkt-UW-1.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RB6b1l-JJ7q-PDQF6t-Qo7-Erft-ZLm-Fi-Bcpkt-UW-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RB6b1l-JJ7q-PDQF6t-Qo7-Erft-ZLm-Fi-Bcpkt-UW-1.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RB6b1l-JJ7q-PDQF6t-Qo7-Erft-ZLm-Fi-Bcpkt-UW-1.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"2a-Obo-RBd-Wuz-KPe-KPl-T4-Boec3-B6tc4-QAMTg-YUPd2-G","id":"2a-Obo-RBd-Wuz-KPe-KPl-T4-Boec3-B6tc4-QAMTg-YUPd2-G","name":"2a Obo RBd Wuz KPe KPl T4 Boec3 B6tc4 QAMTg YUPd2 G","category":"Khung Viền","prompt":"2a-Obo-RBd-Wuz-KPe-KPl-T4-Boec3-B6tc4-QAMTg-YUPd2-G","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RBd-Wuz-KPe-KPl-T4-Boec3-B6tc4-QAMTg-YUPd2-G.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RBd-Wuz-KPe-KPl-T4-Boec3-B6tc4-QAMTg-YUPd2-G.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RBd-Wuz-KPe-KPl-T4-Boec3-B6tc4-QAMTg-YUPd2-G.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RBd-Wuz-KPe-KPl-T4-Boec3-B6tc4-QAMTg-YUPd2-G.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RBd-Wuz-KPe-KPl-T4-Boec3-B6tc4-QAMTg-YUPd2-G.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RBd-Wuz-KPe-KPl-T4-Boec3-B6tc4-QAMTg-YUPd2-G.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RBd-Wuz-KPe-KPl-T4-Boec3-B6tc4-QAMTg-YUPd2-G.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"2a-Obo-RBd-Wuz5oig8k-Dp2kd-P6-T5k7o7-Du0tg-UQHTc","id":"2a-Obo-RBd-Wuz5oig8k-Dp2kd-P6-T5k7o7-Du0tg-UQHTc","name":"2a Obo RBd Wuz5oig8k Dp2kd P6 T5k7o7 Du0tg UQHTc","category":"Khung Viền","prompt":"2a-Obo-RBd-Wuz5oig8k-Dp2kd-P6-T5k7o7-Du0tg-UQHTc","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RBd-Wuz5oig8k-Dp2kd-P6-T5k7o7-Du0tg-UQHTc.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RBd-Wuz5oig8k-Dp2kd-P6-T5k7o7-Du0tg-UQHTc.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RBd-Wuz5oig8k-Dp2kd-P6-T5k7o7-Du0tg-UQHTc.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RBd-Wuz5oig8k-Dp2kd-P6-T5k7o7-Du0tg-UQHTc.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RBd-Wuz5oig8k-Dp2kd-P6-T5k7o7-Du0tg-UQHTc.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RBd-Wuz5oig8k-Dp2kd-P6-T5k7o7-Du0tg-UQHTc.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RBd-Wuz5oig8k-Dp2kd-P6-T5k7o7-Du0tg-UQHTc.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"2a-Obo-RCy9xht-EP7-Mq4m-OYa-Lv-PMEML0-GZi-Ef5-Qeh-M","id":"2a-Obo-RCy9xht-EP7-Mq4m-OYa-Lv-PMEML0-GZi-Ef5-Qeh-M","name":"2a Obo RCy9xht EP7 Mq4m OYa Lv PMEML0 GZi Ef5 Qeh M","category":"Khung Viền","prompt":"2a-Obo-RCy9xht-EP7-Mq4m-OYa-Lv-PMEML0-GZi-Ef5-Qeh-M","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RCy9xht-EP7-Mq4m-OYa-Lv-PMEML0-GZi-Ef5-Qeh-M.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RCy9xht-EP7-Mq4m-OYa-Lv-PMEML0-GZi-Ef5-Qeh-M.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RCy9xht-EP7-Mq4m-OYa-Lv-PMEML0-GZi-Ef5-Qeh-M.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RCy9xht-EP7-Mq4m-OYa-Lv-PMEML0-GZi-Ef5-Qeh-M.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RCy9xht-EP7-Mq4m-OYa-Lv-PMEML0-GZi-Ef5-Qeh-M.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RCy9xht-EP7-Mq4m-OYa-Lv-PMEML0-GZi-Ef5-Qeh-M.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/2a-Obo-RCy9xht-EP7-Mq4m-OYa-Lv-PMEML0-GZi-Ef5-Qeh-M.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"3ce9ab73-5c96-4b78-b9a1-b0117a68a33d","id":"3ce9ab73-5c96-4b78-b9a1-b0117a68a33d","name":"3ce9ab73 5c96 4b78 b9a1 b0117a68a33d","category":"Khung Viền","prompt":"3ce9ab73-5c96-4b78-b9a1-b0117a68a33d","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/3ce9ab73-5c96-4b78-b9a1-b0117a68a33d.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/3ce9ab73-5c96-4b78-b9a1-b0117a68a33d.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/3ce9ab73-5c96-4b78-b9a1-b0117a68a33d.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/3ce9ab73-5c96-4b78-b9a1-b0117a68a33d.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/3ce9ab73-5c96-4b78-b9a1-b0117a68a33d.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/3ce9ab73-5c96-4b78-b9a1-b0117a68a33d.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/3ce9ab73-5c96-4b78-b9a1-b0117a68a33d.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"Cristiano-Ronaldo-1","id":"Cristiano-Ronaldo-1","name":"Cristiano Ronaldo 1","category":"Khung Viền","prompt":"Cristiano-Ronaldo-1","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Cristiano-Ronaldo-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Cristiano-Ronaldo-1.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Cristiano-Ronaldo-1.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Cristiano-Ronaldo-1.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Cristiano-Ronaldo-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Cristiano-Ronaldo-1.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Cristiano-Ronaldo-1.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"DORAEMON-1","id":"DORAEMON-1","name":"DORAEMON 1","category":"Khung Viền","prompt":"DORAEMON-1","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/DORAEMON-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/DORAEMON-1.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/DORAEMON-1.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/DORAEMON-1.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/DORAEMON-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/DORAEMON-1.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/DORAEMON-1.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"HONGNHU","id":"HONGNHU","name":"HONGNHU","category":"Khung Viền","prompt":"HONGNHU","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/HONGNHU.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/HONGNHU.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/HONGNHU.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/HONGNHU.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/HONGNHU.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/HONGNHU.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/HONGNHU.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"MIU-BABIE-2","id":"MIU-BABIE-2","name":"MIU BABIE 2","category":"Khung Viền","prompt":"MIU-BABIE-2","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/MIU-BABIE-2.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/MIU-BABIE-2.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/MIU-BABIE-2.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/MIU-BABIE-2.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/MIU-BABIE-2.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/MIU-BABIE-2.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/MIU-BABIE-2.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"Shin-chan-1","id":"Shin-chan-1","name":"Shin chan 1","category":"Khung Viền","prompt":"Shin-chan-1","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Shin-chan-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Shin-chan-1.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Shin-chan-1.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Shin-chan-1.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Shin-chan-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Shin-chan-1.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Shin-chan-1.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"Tom-And-jerry-1","id":"Tom-And-jerry-1","name":"Tom And jerry 1","category":"Khung Viền","prompt":"Tom-And-jerry-1","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Tom-And-jerry-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Tom-And-jerry-1.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Tom-And-jerry-1.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Tom-And-jerry-1.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Tom-And-jerry-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Tom-And-jerry-1.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/Tom-And-jerry-1.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"a2c7d720-f81f-4b0b-ab64-c59f99f967ed","id":"a2c7d720-f81f-4b0b-ab64-c59f99f967ed","name":"a2c7d720 f81f 4b0b ab64 c59f99f967ed","category":"Khung Viền","prompt":"a2c7d720-f81f-4b0b-ab64-c59f99f967ed","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/a2c7d720-f81f-4b0b-ab64-c59f99f967ed.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/a2c7d720-f81f-4b0b-ab64-c59f99f967ed.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/a2c7d720-f81f-4b0b-ab64-c59f99f967ed.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/a2c7d720-f81f-4b0b-ab64-c59f99f967ed.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/a2c7d720-f81f-4b0b-ab64-c59f99f967ed.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/a2c7d720-f81f-4b0b-ab64-c59f99f967ed.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/a2c7d720-f81f-4b0b-ab64-c59f99f967ed.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"anh-7-red-madrid-1","id":"anh-7-red-madrid-1","name":"anh 7 red madrid 1","category":"Khung Viền","prompt":"anh-7-red-madrid-1","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/anh-7-red-madrid-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/anh-7-red-madrid-1.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/anh-7-red-madrid-1.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/anh-7-red-madrid-1.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/anh-7-red-madrid-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/anh-7-red-madrid-1.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/anh-7-red-madrid-1.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"ben-10-1","id":"ben-10-1","name":"ben 10 1","category":"Khung Viền","prompt":"ben-10-1","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/ben-10-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/ben-10-1.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/ben-10-1.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/ben-10-1.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/ben-10-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/ben-10-1.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/ben-10-1.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"frame_ba_khi","id":"frame_ba_khi","name":"frame ba khi","category":"Khung Viền","prompt":"frame_ba_khi","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/frame_ba_khi.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/frame_ba_khi.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/frame_ba_khi.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/frame_ba_khi.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/frame_ba_khi.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/frame_ba_khi.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/frame_ba_khi.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"hello-kitty-sieeu-cute-1","id":"hello-kitty-sieeu-cute-1","name":"hello kitty sieeu cute 1","category":"Khung Viền","prompt":"hello-kitty-sieeu-cute-1","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/hello-kitty-sieeu-cute-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/hello-kitty-sieeu-cute-1.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/hello-kitty-sieeu-cute-1.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/hello-kitty-sieeu-cute-1.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/hello-kitty-sieeu-cute-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/hello-kitty-sieeu-cute-1.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/hello-kitty-sieeu-cute-1.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"hom_nay_an_gi","id":"hom_nay_an_gi","name":"hom nay an gi","category":"Khung Viền","prompt":"hom_nay_an_gi","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/hom_nay_an_gi.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/hom_nay_an_gi.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/hom_nay_an_gi.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/hom_nay_an_gi.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/hom_nay_an_gi.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/hom_nay_an_gi.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/hom_nay_an_gi.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"ig","id":"ig","name":"ig","category":"Khung Viền","prompt":"ig","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/ig.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/ig.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/ig.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/ig.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/ig.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/ig.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/ig.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"khung-ins","id":"khung-ins","name":"khung ins","category":"Khung Viền","prompt":"khung-ins","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung-ins.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung-ins.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung-ins.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung-ins.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung-ins.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung-ins.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung-ins.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"khung_anh_o_kitty_v_sao","id":"khung_anh_o_kitty_v_sao","name":"khung anh o kitty v sao","category":"Khung Viền","prompt":"khung_anh_o_kitty_v_sao","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_anh_o_kitty_v_sao.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_anh_o_kitty_v_sao.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_anh_o_kitty_v_sao.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_anh_o_kitty_v_sao.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_anh_o_kitty_v_sao.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_anh_o_kitty_v_sao.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_anh_o_kitty_v_sao.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"khung_doraemon_shinchan_kitty","id":"khung_doraemon_shinchan_kitty","name":"khung doraemon shinchan kitty","category":"Khung Viền","prompt":"khung_doraemon_shinchan_kitty","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_doraemon_shinchan_kitty.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_doraemon_shinchan_kitty.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_doraemon_shinchan_kitty.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_doraemon_shinchan_kitty.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_doraemon_shinchan_kitty.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_doraemon_shinchan_kitty.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_doraemon_shinchan_kitty.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"khung_hello_kitty_h_ng_pastel","id":"khung_hello_kitty_h_ng_pastel","name":"khung hello kitty h ng pastel","category":"Khung Viền","prompt":"khung_hello_kitty_h_ng_pastel","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_hello_kitty_h_ng_pastel.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_hello_kitty_h_ng_pastel.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_hello_kitty_h_ng_pastel.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_hello_kitty_h_ng_pastel.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_hello_kitty_h_ng_pastel.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_hello_kitty_h_ng_pastel.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_hello_kitty_h_ng_pastel.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"khung_hello_kitty_pastel_ng_t_ng_o","id":"khung_hello_kitty_pastel_ng_t_ng_o","name":"khung hello kitty pastel ng t ng o","category":"Khung Viền","prompt":"khung_hello_kitty_pastel_ng_t_ng_o","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_hello_kitty_pastel_ng_t_ng_o.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_hello_kitty_pastel_ng_t_ng_o.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_hello_kitty_pastel_ng_t_ng_o.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_hello_kitty_pastel_ng_t_ng_o.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_hello_kitty_pastel_ng_t_ng_o.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_hello_kitty_pastel_ng_t_ng_o.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_hello_kitty_pastel_ng_t_ng_o.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"khung_kh_ng_gian_xanh_pastel","id":"khung_kh_ng_gian_xanh_pastel","name":"khung kh ng gian xanh pastel","category":"Khung Viền","prompt":"khung_kh_ng_gian_xanh_pastel","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_kh_ng_gian_xanh_pastel.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_kh_ng_gian_xanh_pastel.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_kh_ng_gian_xanh_pastel.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_kh_ng_gian_xanh_pastel.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_kh_ng_gian_xanh_pastel.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_kh_ng_gian_xanh_pastel.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_kh_ng_gian_xanh_pastel.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"khung_nh_hoa_pastel_vi_n_xanh_m_nh","id":"khung_nh_hoa_pastel_vi_n_xanh_m_nh","name":"khung nh hoa pastel vi n xanh m nh","category":"Khung Viền","prompt":"khung_nh_hoa_pastel_vi_n_xanh_m_nh","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_hoa_pastel_vi_n_xanh_m_nh.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_hoa_pastel_vi_n_xanh_m_nh.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_hoa_pastel_vi_n_xanh_m_nh.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_hoa_pastel_vi_n_xanh_m_nh.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_hoa_pastel_vi_n_xanh_m_nh.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_hoa_pastel_vi_n_xanh_m_nh.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_hoa_pastel_vi_n_xanh_m_nh.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"khung_nh_n_pastel_vi_n_ren","id":"khung_nh_n_pastel_vi_n_ren","name":"khung nh n pastel vi n ren","category":"Khung Viền","prompt":"khung_nh_n_pastel_vi_n_ren","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_n_pastel_vi_n_ren.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_n_pastel_vi_n_ren.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_n_pastel_vi_n_ren.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_n_pastel_vi_n_ren.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_n_pastel_vi_n_ren.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_n_pastel_vi_n_ren.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_n_pastel_vi_n_ren.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"khung_nh_pastel_vi_n_s_h_i_c_u","id":"khung_nh_pastel_vi_n_s_h_i_c_u","name":"khung nh pastel vi n s h i c u","category":"Khung Viền","prompt":"khung_nh_pastel_vi_n_s_h_i_c_u","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_pastel_vi_n_s_h_i_c_u.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_pastel_vi_n_s_h_i_c_u.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_pastel_vi_n_s_h_i_c_u.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_pastel_vi_n_s_h_i_c_u.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_pastel_vi_n_s_h_i_c_u.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_pastel_vi_n_s_h_i_c_u.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_pastel_vi_n_s_h_i_c_u.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"khung_nh_shin_chan_vi_n_m_nh","id":"khung_nh_shin_chan_vi_n_m_nh","name":"khung nh shin chan vi n m nh","category":"Khung Viền","prompt":"khung_nh_shin_chan_vi_n_m_nh","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_shin_chan_vi_n_m_nh.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_shin_chan_vi_n_m_nh.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_shin_chan_vi_n_m_nh.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_shin_chan_vi_n_m_nh.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_shin_chan_vi_n_m_nh.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_shin_chan_vi_n_m_nh.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_shin_chan_vi_n_m_nh.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"khung_nh_vu_ng_m_ng_nh_n_b_c","id":"khung_nh_vu_ng_m_ng_nh_n_b_c","name":"khung nh vu ng m ng nh n b c","category":"Khung Viền","prompt":"khung_nh_vu_ng_m_ng_nh_n_b_c","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_vu_ng_m_ng_nh_n_b_c.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_vu_ng_m_ng_nh_n_b_c.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_vu_ng_m_ng_nh_n_b_c.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_vu_ng_m_ng_nh_n_b_c.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_vu_ng_m_ng_nh_n_b_c.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_vu_ng_m_ng_nh_n_b_c.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_nh_vu_ng_m_ng_nh_n_b_c.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"khung_vu_ng_ng_i_sao_h_ng_pastel","id":"khung_vu_ng_ng_i_sao_h_ng_pastel","name":"khung vu ng ng i sao h ng pastel","category":"Khung Viền","prompt":"khung_vu_ng_ng_i_sao_h_ng_pastel","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_vu_ng_ng_i_sao_h_ng_pastel.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_vu_ng_ng_i_sao_h_ng_pastel.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_vu_ng_ng_i_sao_h_ng_pastel.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_vu_ng_ng_i_sao_h_ng_pastel.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_vu_ng_ng_i_sao_h_ng_pastel.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_vu_ng_ng_i_sao_h_ng_pastel.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_vu_ng_ng_i_sao_h_ng_pastel.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"khung_xanh_v_tay_sao_v_ng","id":"khung_xanh_v_tay_sao_v_ng","name":"khung xanh v tay sao v ng","category":"Khung Viền","prompt":"khung_xanh_v_tay_sao_v_ng","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_xanh_v_tay_sao_v_ng.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_xanh_v_tay_sao_v_ng.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_xanh_v_tay_sao_v_ng.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_xanh_v_tay_sao_v_ng.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_xanh_v_tay_sao_v_ng.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_xanh_v_tay_sao_v_ng.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/khung_xanh_v_tay_sao_v_ng.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"kitty-1","id":"kitty-1","name":"kitty 1","category":"Khung Viền","prompt":"kitty-1","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/kitty-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/kitty-1.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/kitty-1.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/kitty-1.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/kitty-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/kitty-1.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/kitty-1.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"melody-1","id":"melody-1","name":"melody 1","category":"Khung Viền","prompt":"melody-1","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/melody-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/melody-1.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/melody-1.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/melody-1.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/melody-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/melody-1.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/melody-1.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_ech_xanh","id":"pb_ech_xanh","name":"ech xanh","category":"Khung Viền","prompt":"pb_ech_xanh","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_ech_xanh.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_ech_xanh.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_ech_xanh.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_ech_xanh.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_ech_xanh.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_ech_xanh.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_ech_xanh.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_galaxy","id":"pb_galaxy","name":"galaxy","category":"Khung Viền","prompt":"pb_galaxy","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_galaxy.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_galaxy.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_galaxy.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_galaxy.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_galaxy.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_galaxy.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_galaxy.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_single_denim_ripped","id":"pb_single_denim_ripped","name":"single denim ripped","category":"Khung Viền","prompt":"pb_single_denim_ripped","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_denim_ripped.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_denim_ripped.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_denim_ripped.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_denim_ripped.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_denim_ripped.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_denim_ripped.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_denim_ripped.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_single_film_nostalgia","id":"pb_single_film_nostalgia","name":"single film nostalgia","category":"Khung Viền","prompt":"pb_single_film_nostalgia","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_film_nostalgia.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_film_nostalgia.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_film_nostalgia.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_film_nostalgia.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_film_nostalgia.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_film_nostalgia.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_film_nostalgia.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_single_y2k_silver_holo","id":"pb_single_y2k_silver_holo","name":"single y2k silver holo","category":"Khung Viền","prompt":"pb_single_y2k_silver_holo","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_y2k_silver_holo.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_y2k_silver_holo.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_y2k_silver_holo.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_y2k_silver_holo.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_y2k_silver_holo.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_y2k_silver_holo.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_single_y2k_silver_holo.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_strawberry","id":"pb_strawberry","name":"strawberry","category":"Khung Viền","prompt":"pb_strawberry","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_strawberry.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_strawberry.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_strawberry.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_strawberry.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_strawberry.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_strawberry.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_strawberry.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_trung_bac_thao","id":"pb_trung_bac_thao","name":"trung bac thao","category":"Khung Viền","prompt":"pb_trung_bac_thao","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_trung_bac_thao.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_trung_bac_thao.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_trung_bac_thao.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_trung_bac_thao.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_trung_bac_thao.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_trung_bac_thao.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_trung_bac_thao.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_vien_hello_kitty","id":"pb_vien_hello_kitty","name":"vien hello kitty","category":"Khung Viền","prompt":"pb_vien_hello_kitty","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_vien_hello_kitty.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_vien_hello_kitty.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_vien_hello_kitty.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_vien_hello_kitty.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_vien_hello_kitty.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_vien_hello_kitty.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_vien_hello_kitty.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"pb_vintage","id":"pb_vintage","name":"vintage","category":"Khung Viền","prompt":"pb_vintage","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_vintage.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_vintage.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_vintage.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_vintage.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_vintage.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_vintage.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/pb_vintage.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"realmadrid-1","id":"realmadrid-1","name":"realmadrid 1","category":"Khung Viền","prompt":"realmadrid-1","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/realmadrid-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/realmadrid-1.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/realmadrid-1.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/realmadrid-1.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/realmadrid-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/realmadrid-1.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/realmadrid-1.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"sao-b-ng-1","id":"sao-b-ng-1","name":"sao b ng 1","category":"Khung Viền","prompt":"sao-b-ng-1","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/sao-b-ng-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/sao-b-ng-1.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/sao-b-ng-1.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/sao-b-ng-1.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/sao-b-ng-1.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/sao-b-ng-1.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/sao-b-ng-1.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"th-ch-lofi-chill","id":"th-ch-lofi-chill","name":"th ch lofi chill","category":"Khung Viền","prompt":"th-ch-lofi-chill","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/th-ch-lofi-chill.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/th-ch-lofi-chill.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/th-ch-lofi-chill.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/th-ch-lofi-chill.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/th-ch-lofi-chill.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/th-ch-lofi-chill.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/th-ch-lofi-chill.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"transparent-frame-final","id":"transparent-frame-final","name":"transparent frame final","category":"Khung Viền","prompt":"transparent-frame-final","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/transparent-frame-final.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/transparent-frame-final.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/transparent-frame-final.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/transparent-frame-final.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/transparent-frame-final.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/transparent-frame-final.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/transparent-frame-final.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"stk_gojo_satoru","id":"stk_gojo_satoru","name":"gojo satoru","category":"Sticker","prompt":"stk_gojo_satoru","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_gojo_satoru.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_gojo_satoru.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_gojo_satoru.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_gojo_satoru.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_gojo_satoru.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_gojo_satoru.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_gojo_satoru.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"stk_jollibee","id":"stk_jollibee","name":"jollibee","category":"Sticker","prompt":"stk_jollibee","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_jollibee.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_jollibee.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_jollibee.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_jollibee.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_jollibee.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_jollibee.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_jollibee.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"stk_mu_ngu_khoc","id":"stk_mu_ngu_khoc","name":"mu ngu khoc","category":"Sticker","prompt":"stk_mu_ngu_khoc","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_mu_ngu_khoc.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_mu_ngu_khoc.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_mu_ngu_khoc.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_mu_ngu_khoc.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_mu_ngu_khoc.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_mu_ngu_khoc.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_mu_ngu_khoc.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"stk_nak_ve_than","id":"stk_nak_ve_than","name":"nak ve than","category":"Sticker","prompt":"stk_nak_ve_than","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_nak_ve_than.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_nak_ve_than.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_nak_ve_than.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_nak_ve_than.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_nak_ve_than.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_nak_ve_than.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_nak_ve_than.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"stk_shopee_food","id":"stk_shopee_food","name":"shopee food","category":"Sticker","prompt":"stk_shopee_food","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_shopee_food.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_shopee_food.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_shopee_food.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_shopee_food.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_shopee_food.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_shopee_food.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_shopee_food.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true},{"uid":"stk_tai_tho","id":"stk_tai_tho","name":"tai tho","category":"Sticker","prompt":"stk_tai_tho","style":"cutout","type":"normal","filterType":"normal","overlay":true,"imageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_tai_tho.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_tai_tho.png","overlayImageUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_tai_tho.png","overlayImageURL":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_tai_tho.png","tintColor":"#FFD6E0","colors":["#FFD6E0","#FFE4EC"],"captureButtonColors":["#FFD6E0","#FFE4EC"],"icon":{"url":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_tai_tho.png","iconUrl":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_tai_tho.png","remoteImage":"https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/stk_tai_tho.png","sfSymbol":"camera.filters","symbol":"camera.filters","emoji":""},"outputUrl":null,"productUrl":null,"textColor":"#FFFFFF","referenceImages":[],"requires_gold":false,"requiresGold":false,"is_gold":false,"isGold":false,"unlocked":true,"is_unlocked":true,"isUnlocked":true,"free":true,"allowsTryFilter":true,"allows_try_filter":true,"tryButtonEnabled":true,"try_button_enabled":true}],"created_filters":[]}),
camera_roll_preview_enabled: "true",
camera_roll_video_enabled: "true",
camera_roll_video_upload_enabled: "true",
internal_camera_roll_video_upload_enabled: "true",
longer_camera_roll_videos_enabled: "true",
camera_roll_video_max_duration: durationStr,
camera_roll_max_duration: durationStr,
camera_roll_duration: durationStr,
max_video_duration: durationStr,
video_max_duration: durationStr,
video_trim_max_duration: durationStr,
trim_max_duration: durationStr,
gold_max_duration: durationStr,
goldMaxDuration: durationStr,
max_file_size: MAX_SIZE_BYTES.toString(),
max_upload_bytes: MAX_SIZE_BYTES.toString(),
video_quality_mbps: "0.6",
video_sound_enabled: "true",
microphone_enabled: "true",
camera_microphone_enabled: "true",
audio_session_deactivation_enabled: "true",
zoom_enabled: "true",
upload_main: "false",
upload_main_image_quality: "1.0",
upload_main_image_size: "1440",
upload_thumbnail_image_quality: "1.0",
upload_thumbnail_image_size: "1020"
});
Object.assign(obj.entries, {
max_friends_count: "999999",
friend_limit_mode: "0",
soft_friend_limit_threshold_count: "999999",
show_friend_limit_on_cam: "false",
signup_max_friends_count: "999999",
celebrity_inbox_limit: "999999",
celebrity_inbox_enabled: "true",
celebrity_vip_qr_redemption_enabled: "true",
friend_limit_geo_override: JSON.stringify({ experiments: {}, area_code_overrides: {} }),
friends_sheet_locket_count_config: JSON.stringify({
items: [
{ threshold: 0, icon_name: "heart" },
{ threshold: 1, icon_name: "heart.fill" },
{ threshold: 10, emoji: "ðŸ¤" },
{ threshold: 100, emoji: "ðŸ’›" },
{ threshold: 500, emoji: "â¤ï¸â€ðŸ”¥" },
{ threshold: 1000, emoji: "ðŸŒŸðŸ«¶ðŸŒŸ" },
{ threshold: 2000, emoji: "âœ¨ðŸ’Ÿâœ¨" },
{ threshold: 5000, emoji: "âš¡ï¸ðŸ˜µâ€ðŸ’«âš¡" },
{ threshold: 10000, emoji: "âœ¨âš¡ï¸ðŸ˜±âš¡âœ¨" }
]
}),
friend_locket_count_config: JSON.stringify({
items: [
{ threshold: 0, icon_name: "heart" },
{ threshold: 1, icon_name: "heart.fill" },
{ threshold: 10, emoji: "ðŸ¤" },
{ threshold: 100, emoji: "ðŸ’›" },
{ threshold: 500, emoji: "â¤ï¸â€ðŸ”¥" },
{ threshold: 1000, emoji: "âœ¨ðŸ’—âœ¨" },
{ threshold: 2000, emoji: "âœ¨ï¸â­ï¸âœ¨" },
{ threshold: 5000, emoji: "âœ¨ðŸ’Žâœ¨" },
{ threshold: 10000, emoji: "âœ¨ðŸ”ðŸ’›âœ¨" }
]
}),
new_friends_monitoring_enabled: "true",
improved_friend_suggestions: "true",
show_friend_suggestions_by_default: "true",
emoji_friend_suggestions: "true",
prompt_contact_permissions_on_search: "true",
populate_phone_numbers_from_suggest_friends: "true",
hide_friends_enabled: "true",
hide_invite_links: "false",
hide_skip_contacts: "true",
show_all_contacts: "true",
show_invite_suggestions: "true",
show_no_friends_bottom_sheet: "false",
signup_allow_skip_add_friends: "true",
signup_custom_profile_picture: "true",
user_data_export_enabled: "true",
username_suggestions_enabled: "true"
});
try {
var streak = JSON.parse(obj.entries.streak_config || "{}");
streak.minimum_recovery_count = 0;
streak.minimum_display_count = 0;
obj.entries.streak_config = JSON.stringify(streak);
} catch (e) { }
Object.assign(obj.entries, {
moment_views_enabled: "true",
moment_views_v2: "true",
record_moment_views: "true",
notify_moment_views: "true",
get_moment_views_as_cloud_function: "true",
moment_reactions_v2: "true",
chat_reactions_enabled: "true",
conversation_reactions: "true",
typing_indicators_enabled: "true",
unsend_message_enabled: "true",
reply_prototype_enabled: "true",
messages_integration: "true",
conversations_enabled: "true",
fetch_moments_in_conversation: "true",
hide_chat_button: "false",
groups_enabled: "true",
group_contact_invites_enabled: "true",
groups_onboarding_accept_invite_preview_enabled: "true",
chat_hyperlink_enabled_mode: "always_enabled",
conversation_drafts_enabled: "true",
send_to_self_only_mode: "always_enabled",
time_travel_rewind_v2_enabled: "true",
calendar_delete_moment_enabled: "true",
calendar_rewind_enabled: "false",
locket_yearbook_story_sharing_encouraged: "true",
rollcall_enabled: "true",
rollcall_comment_actions: "true",
rollcall_profile_button: "true",
rollcall_prompt_export_after_share: "true",
rollcall_confirm_skip_tagging: "false",
rollcall_tap_to_tag_enabled: "false"
});
Object.assign(obj.entries, {
widget_frame_event_max_images: "10",
android_widget_frame_event_enabled: "true",
widget_badge_enabled: "true",
widget_badge_v2: "true",
widget_stale_state_enabled: "false",
widget_last_sent_indicator: "false",
widget_sync_token_reload_mode: "clearTokenNever",
widget_frame_event: JSON.stringify({
uid: "shinchan_2026",
url: "https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/shin_2026.png",
use_local_time_zone: true,
placement: "below",
start_at: "2020-01-01T00:00:00",
end_at: "2099-12-31T23:59:59"
}),
custom_widget_frames: "enabled",
custom_widget_frames_enabled: "true",
widget_frames_config: JSON.stringify({
enabled: true,
allow_custom_frames: true,
unlock_all_styles: true,
default_style: "royal_gold_vip",
styles: [
{
id: "royal_gold_vip",
name: "ðŸ‘‘ VIP Royal Gold",
border_style: "ornate_gold",
crown_badge: true,
badge_text: "VIP",
corner_radius: 28.0,
glow_effect: true,
glow_color: "#FFD700",
overlay_asset: "royal_crown_frame"
},
{
id: "verified_blue_vip",
name: "ðŸ’Ž TÃ­ch Xanh Verified VIP",
border_style: "ornate_gold",
crown_badge: true,
badge_text: "VERIFIED",
corner_radius: 28.0,
glow_effect: true,
glow_color: "#1D9BF0",
overlay_asset: ""
}
]
}),
widget_frame_styles: JSON.stringify([
"royal_gold_vip",
"verified_blue_vip",
"gold_luxury",
"classic"
]),
seasonal_frames_config: JSON.stringify({
enabled: true,
auto_rotate: false,
override_default: true,
current_season_theme: "royal_gold_vip"
}),
live_activity_onboarding: "true",
live_activity_onboarding_variant: "friending",
register_live_activity_push_to_start_token: "true",
live_activity_remove_stale_start_token: "true",
notification_preferences_live_activities: "true",
notification_preferences: "true",
notification_reply_body_visible: "true",
prompt_notification_permissions_after_friending: "true",
activity_bar_enabled: "true",
journal_activity_bar_enabled: "true",
journal_settings: JSON.stringify({
debug_menu_enabled: false,
focus_animation: true,
compact_header: true,
friends_button: true,
reverse_scroll_direction: false,
streak_visualization: true,
streak_visualization_style: "gradient",
streak_header_minimum_count: 0,
streak_visualization_minimum_count: 2,
overlay_indicators: {
location: true,
music: true,
static_content: true,
weather: true
}
}),
qr_code_config: JSON.stringify({ profile_enabled: true, scanning_enabled: true }),
custom_profile_pics: "true",
profile_menu_v2_enabled: "true"
});
Object.assign(obj.entries, {
cdn_domain_replacements: JSON.stringify({
"firebasestorage.googleapis.com": "cdn.locketcamera.com"
}),
cdn_domain_replacements_video: "true",
storage_bucket: "gs://locket-img",
storage_bucket_video: "gs://locket-video",
image_cache_max_age_sec: "157680000",
image_cache_max_size: "400000000",
history_cache_age_days: "1000",
user_cache_max_age_sec: "691200",
friends_cache_max_age_sec: "2592000",
image_fetch_cache: "true",
image_cache_use_shared: "true",
use_doc_dir_for_image_cache: "true",
efficient_history_cache_invalidation: "true",
timestamp_based_history_fetches: "true",
get_latest_moment_v2: "true",
fetch_users_from_cloud_function: "true",
refresh_interval: "60",
firestore_refresh_v2: "true",
firestore_refresh_v3: "true",
keychain_access_retries: "true",
blocked_users_cached_sync_enabled: "true",
beta_features_enabled: "true",
join_testflight_enabled: "true",
safety_center: "true",
help_center: "true",
support_v2: "true",
privacy_choices_setting: "true",
request_att_permission: "true",
invite_link_preview_variant: "4",
share_history_config: JSON.stringify({ prompt_enabled: false, fetching_enabled: true }),
share_history_prompt_enabled: "false",
use_thumbnails_for_sharing: "true",
use_thumbnails_in_timeline: "true",
persist_onboarding_step: "true",
onboarding_contact_permission_step: "true"
});
Object.assign(obj.entries, {
overlay_navigator_enabled: "true",
overlays_v2_config: JSON.stringify({ suggestions_enabled: true }),
captions_enabled: "true",
music_caption_enabled: "true",
music_caption_song_preview_enabled: "true",
link_caption_link_enabled: "true",
overlay_dynamic_captions: JSON.stringify([
"standard", "poll", "color_palette", "review", "music", "location",
"weather", "time", "streak", "star_sign", "party_time", "locket_count",
"good_morning", "goodnight", "ootd", "miss_you", "custom", "phunu_2010", "halloween_2026"
]),
overlay_items: JSON.stringify([
{
"section": "ðŸŽ¨ HoÃ ng Tiáº¿n",
"items": [
{
"overlay_id": "caption:standard",
"source": "local",
"caption": {
"type": "standard"
}
},
{
"overlay_id": "caption:link",
"source": "local",
"caption": {
"type": "link"
},
"overlay_type": "caption"
},
{
"overlay_id": "caption:review",
"source": "local",
"caption": {
"type": "review"
}
},
{
"overlay_id": "caption:music",
"source": "local",
"caption": {
"type": "music"
}
},
{
"overlay_id": "caption:location",
"source": "local",
"caption": {
"type": "location"
}
},
{
"overlay_id": "caption:weather",
"source": "local",
"caption": {
"type": "weather"
}
},
{
"overlay_id": "caption:time",
"source": "local",
"caption": {
"type": "time"
}
},
{
"overlay_id": "caption:streak",
"source": "local",
"caption": {
"type": "streak"
}
},
{
"overlay_id": "caption:star_sign",
"source": "local",
"caption": {
"type": "star_sign"
}
},
{
"overlay_id": "caption:poll",
"source": "local",
"caption": {
"type": "poll"
}
},
{
"overlay_id": "caption:color_palette",
"source": "local",
"caption": {
"type": "color_palette"
}
},
{
"overlay_id": "caption:live",
"source": "local",
"caption": {
"type": "live"
}
},
{
"overlay_id": "caption:locket_count",
"source": "local",
"caption": {
"type": "locket_count"
}
}
]
},
{
"section": "ðŸŽ¨ TÃ¬nh yÃªu & CÆ¡m chÃ³ ðŸ’•",
"items": [
{
"overlay_id": "caption:em_nho_anhh",
"source": "remote",
"caption": {
"background": {
"colors": [
"#FF6B81",
"#FF8E9E",
"#FFB3C6"
]
},
"icon": {
"data": "ðŸ¥º",
"type": "emoji"
},
"max_lines": 1,
"text": "em nhá»› anhh",
"text_color": "#8C1938",
"type": "static_content"
}
},
{
"overlay_id": "caption:nho_anh_phien",
"source": "remote",
"caption": {
"background": {
"colors": [
"#F0B5CB",
"#F6D0DF",
"#DCCAF0"
]
},
"icon": {
"data": "ðŸ¥º",
"type": "emoji"
},
"max_lines": 1,
"text": "nhá»› anh tá»›i má»©c hÆ¡i phiá»n",
"text_color": "#70445A",
"type": "static_content"
}
},
{
"overlay_id": "caption:i_love_you",
"source": "remote",
"caption": {
"background": {
"colors": [
"#FF8FAB",
"#FFC2D1",
"#FFE5EC"
]
},
"icon": {
"data": "ðŸ’—",
"type": "emoji"
},
"max_lines": 1,
"text": "i love you",
"text_color": "#8A304F",
"type": "static_content"
}
},
{
"overlay_id": "caption:yeu_cuc_dang",
"source": "remote",
"caption": {
"background": {
"colors": [
"#F2B5C8",
"#F8D5D9",
"#F6E5D2"
]
},
"icon": {
"data": "ðŸŽ€",
"type": "emoji"
},
"max_lines": 1,
"text": "yÃªu cá»¥c dÃ ng",
"text_color": "#754454",
"type": "static_content"
}
},
{
"overlay_id": "caption:yeu_emmm",
"source": "remote",
"caption": {
"background": {
"colors": [
"#F2AFC6",
"#F7C9D9",
"#E5CFF4"
]
},
"icon": {
"data": "ðŸ’—",
"type": "emoji"
},
"max_lines": 1,
"text": "Yeu Emmm",
"text_color": "#70445C",
"type": "static_content"
}
},
{
"overlay_id": "caption:yeu_anhhh",
"source": "remote",
"caption": {
"background": {
"colors": [
"#B8C9F2",
"#D5DDF8",
"#E8CFF0"
]
},
"icon": {
"data": "ðŸ«¶",
"type": "emoji"
},
"max_lines": 1,
"text": "Yeu Anhhh",
"text_color": "#414C72",
"type": "static_content"
}
},
{
"overlay_id": "caption:baby_love",
"source": "remote",
"caption": {
"background": {
"colors": [
"#FFB6C1",
"#FF69B4",
"#FF1493"
]
},
"icon": {
"data": "ðŸ§¸",
"type": "emoji"
},
"max_lines": 1,
"text": "Baby Love ðŸ’–",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:muon_duoc_om",
"source": "remote",
"caption": {
"background": {
"colors": [
"#FF9A9E",
"#FECFEF"
]
},
"icon": {
"data": "ðŸ«‚",
"type": "emoji"
},
"max_lines": 1,
"text": "Muá»‘n Ä‘Æ°á»£c Ã´m",
"text_color": "#FFFFFF",
"type": "static_content"
}
},
{
"overlay_id": "caption:cho_hun_mieng",
"source": "remote",
"caption": {
"background": {
"colors": [
"#F3AFC7",
"#F8D0D8",
"#F4C9BB"
]
},
"icon": {
"data": "ðŸ˜˜",
"type": "emoji"
},
"max_lines": 1,
"text": "cho hun miáº¿ng coi",
"text_color": "#754252",
"type": "static_content"
}
},
{
"overlay_id": "caption:me_anh_me_ngu",
"source": "remote",
"caption": {
"background": {
"colors": [
"#C4C8EF",
"#DED3F4",
"#EBCDE4"
]
},
"icon": {
"data": "ðŸ’¤",
"type": "emoji"
},
"max_lines": 1,
"text": "mÃª anh hÆ¡n mÃª ngá»§",
"text_color": "#4F4770",
"type": "static_content"
}
},
{
"overlay_id": "caption:be_be_can_do",
"source": "remote",
"caption": {
"background": {
"colors": [
"#FF8FAB",
"#FFC2D1",
"#FFE5EC"
]
},
"icon": {
"data": "ðŸŽ€",
"type": "emoji"
},
"max_lines": 1,
"text": "em bÃ© cáº§n Ä‘Æ°á»£c dá»—",
"text_color": "#812D4A",
"type": "static_content"
}
},
{
"overlay_id": "caption:iu_thi_noi",
"source": "remote",
"caption": {
"background": {
"colors": [
"#FFD166",
"#FFE8A3",
"#FFF3D0"
]
},
"icon": {
"data": "ðŸ¤­",
"type": "emoji"
},
"max_lines": 1,
"text": "iu thÃ¬ nÃ³i, Ä‘á»«ng cÃ³ ngáº¡i",
"text_color": "#704510",
"type": "static_content"
}
},
{
"overlay_id": "caption:iu_hong_thi_bao",
"source": "remote",
"caption": {
"background": {
"colors": [
"#FF6B6B",
"#FF9999",
"#FFD1C9"
]
},
"icon": {
"data": "ðŸŽ€",
"type": "emoji"
},
"max_lines": 1,
"text": "iu hong thÃ¬ báº£o",
"text_color": "#812626",
"type": "static_content"
}
},
{
"overlay_id": "caption:anh_thuong_em",
"source": "remote",
"caption": {
"background": {
"colors": [
"#A0C4FF",
"#BDE0FE",
"#DFF3FF"
]
},
"icon": {
"data": "ðŸ¥¹",
"type": "emoji"
},
"max_lines": 1,
"text": "anh cÃ³ thÆ°Æ¡ng em thiá»‡t hong",
"text_color": "#23466F",
"type": "static_content"
}
},
{
"overlay_id": "caption:yeu_em_nhiem_vu",
"source": "remote",
"caption": {
"background": {
"colors": [
"#B7E4C7",
"#D8F3DC",
"#F0FFF1"
]
},
"icon": {
"data": "ðŸ«¡",
"type": "emoji"
},
"max_lines": 1,
"text": "yÃªu em lÃ  nhiá»‡m vá»¥ cáº£ Ä‘á»i",
"text_color": "#24563A",
"type": "static_content"
}
},
{
"overlay_id": "caption:crush_nhin",
"source": "remote",
"caption": {
"background": {
"colors": [
"#CDB4DB",
"#E2CFEA",
"#F3E5F5"
]
},
"icon": {
"data": "ðŸ« ",
"type": "emoji"
},
"max_lines": 1,
"text": "crush nhÃ¬n em má»™t cÃ¡i lÃ  xong",
"text_color": "#593B68",
"type": "static_content"
}
},
{
"overlay_id": "caption:ngoai_le_cua_em",
"source": "remote",
"caption": {
"background": {
"colors": [
"#80CBC4",
"#B2DFDB",
"#E0F2F1"
]
},
"icon": {
"data": "ðŸ«¶",
"type": "emoji"
},
"max_lines": 1,
"text": "anh lÃ  ngoáº¡i lá»‡ cá»§a em",
"text_color": "#205953",
"type": "static_content"
}
},
{
"overlay_id": "caption:dang_ban_tuong_tu",
"source": "remote",
"caption": {
"background": {
"colors": [
"#1A2980",
"#26D0CE"
]
},
"icon": {
"data": "ðŸ’­",
"type": "emoji"
},
"max_lines": 1,
"text": "Äang báº­n tÆ°Æ¡ng tÆ°",
"text_color": "#FFFFFF",
"type": "static_content"
}
},
{
"overlay_id": "caption:mac_bay_tinh_yeu",
"source": "remote",
"caption": {
"background": {
"colors": [
"#EE9CA7",
"#FFDDE1"
]
},
"icon": {
"data": "ðŸ’˜",
"type": "emoji"
},
"max_lines": 1,
"text": "Máº¯c báº«y tÃ¬nh yÃªu",
"text_color": "#000000E6",
"type": "static_content"
}
},
{
"overlay_id": "caption:minh_cuoi_nhau",
"source": "remote",
"caption": {
"background": {
"colors": [
"#F0B8CD",
"#F7D4DF",
"#E7C9EF"
]
},
"icon": {
"data": "ðŸ’",
"type": "emoji"
},
"max_lines": 1,
"text": "hÃ´ng áº¥y mÃ¬nh cÆ°á»›i nhau Ä‘i",
"text_color": "#70465B",
"type": "static_content"
}
},
{
"overlay_id": "caption:wedding_time",
"source": "remote",
"caption": {
"background": {
"colors": [
"#FFE4E1",
"#E73C7E"
]
},
"icon": {
"data": "ðŸ’",
"type": "emoji"
},
"max_lines": 1,
"text": "Wedding Time!",
"localized_text": {
"en": "Wedding Time!",
"vn": "ÄÃ¡m cÆ°á»›i nÃ¨!"
},
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:dating_time",
"source": "remote",
"caption": {
"background": {
"colors": [
"#E91E63",
"#F44336"
]
},
"icon": {
"data": "ðŸ’•",
"type": "emoji"
},
"max_lines": 1,
"text": "Dating Time!",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:tuong_love_hoa_ra_lop",
"source": "remote",
"caption": {
"background": {
"colors": [
"#C9184A",
"#FF4D6D",
"#FFB3C6"
]
},
"icon": {
"data": "â¤ï¸ðŸ©¹",
"type": "emoji"
},
"max_lines": 1,
"text": "TÆ°á»Ÿng love hoÃ¡ ra lá»‘p",
"text_color": "#64152F",
"type": "static_content"
}
},
{
"overlay_id": "caption:cam_thay_hanh_phuc",
"source": "remote",
"caption": {
"background": {
"colors": [
"#EC407A",
"#F8BBD0"
]
},
"icon": {
"data": "ðŸ‡»ðŸ‡³",
"type": "emoji"
},
"max_lines": 1,
"text": "Cáº£m tháº¥y háº¡nh phÃºc",
"localized_text": {
"en": "Feeling Happy",
"vn": "Cáº£m tháº¥y háº¡nh phÃºc"
},
"text_color": "#FFFFFFE6",
"type": "static_content"
}
}
]
},
{
"section": "ðŸŽ¨ Holiday Caption",
"items": [
{
"overlay_id": "caption:halloween_2026",
"source": "remote",
"caption": {
"background": {
"colors": [
"#150804",
"#C8540D"
]
},
"icon": {
"data": "ðŸŽƒ",
"type": "emoji"
},
"max_lines": 1,
"text": "Halloween",
"localized_text": {
"en": "Halloween",
"vn": "Halloween"
},
"text_color": "#FFB182",
"type": "static_content"
}
},
{
"overlay_id": "caption:autumn_2026",
"source": "remote",
"caption": {
"background": {
"colors": [
"#FFE0A0",
"#F6A53A"
]
},
"icon": {
"data": "ðŸ‚",
"type": "emoji"
},
"max_lines": 1,
"text": "Xin chÃ o MÃ¹a Thu",
"localized_text": {
"en": "Xin chÃ o MÃ¹a Thu",
"vn": "Xin chÃ o MÃ¹a Thu"
},
"text_color": "#FFFFFF",
"type": "static_content"
}
},
{
"overlay_id": "caption:christmas_eve_2026",
"source": "remote",
"caption": {
"background": {
"colors": [
"#2FA85F",
"#176B3A"
]
},
"icon": {
"data": "ðŸ•¯ï¸",
"type": "emoji"
},
"max_lines": 1,
"text": "GiÃ¡ng sinh an lÃ nh",
"localized_text": {
"en": "GiÃ¡ng sinh an lÃ nh",
"vn": "GiÃ¡ng sinh an lÃ nh"
},
"text_color": "#FFFFFF",
"type": "static_content"
}
},
{
"overlay_id": "caption:christmas_day_2026",
"source": "remote",
"caption": {
"background": {
"colors": [
"#E53935",
"#A81818"
]
},
"icon": {
"data": "ðŸŽ„",
"type": "emoji"
},
"max_lines": 1,
"text": "GiÃ¡ng sinh an lÃ nh",
"localized_text": {
"en": "GiÃ¡ng sinh an lÃ nh",
"vn": "GiÃ¡ng sinh an lÃ nh"
},
"text_color": "#FFFFFF",
"type": "static_content"
}
},
{
"overlay_id": "caption:new_years_eve_2026",
"source": "remote",
"caption": {
"background": {
"colors": [
"#FFC64B",
"#FFEDBF"
]
},
"icon": {
"data": "ðŸ¥‚",
"type": "emoji"
},
"max_lines": 1,
"text": "Xin chÃ o 2027!",
"localized_text": {
"en": "Xin chÃ o 2027!",
"vn": "Xin chÃ o 2027!"
},
"text_color": "#643F00",
"type": "static_content"
}
},
{
"overlay_id": "caption:new_years_day_2027",
"source": "remote",
"caption": {
"background": {
"colors": [
"#3B00EC",
"#823FFF"
]
},
"icon": {
"data": "ðŸ’«",
"type": "emoji"
},
"max_lines": 1,
"text": "Xin chÃ o 2027!",
"localized_text": {
"en": "Xin chÃ o 2027!",
"vn": "Xin chÃ o 2027!"
},
"text_color": "#FFFFFF",
"type": "static_content"
}
},
{
"overlay_id": "caption:new_years_day_2027_alternate",
"source": "remote",
"caption": {
"background": {
"colors": [
"#FF0062",
"#FF783F"
]
},
"max_lines": 1,
"text": "2027",
"text_color": "#FFFFFF",
"type": "static_content"
}
}
]
},
{
"section": "ðŸŽ¨ Decorative by Locket",
"items": [
{
"overlay_id": "caption:toi_nho_em",
"source": "remote",
"caption": {
"background": {
"colors": [
"#FFFFFF",
"#6D9EEB"
]
},
"max_lines": 1,
"text": "ë³´ê³  ì‹¶ì–´ ðŸ¥º",
"text_color": "#000000E6",
"type": "static_content"
}
},
{
"overlay_id": "caption:party_time",
"source": "remote",
"caption": {
"background": {
"colors": [
"#5EFFF5",
"#FCFF57"
]
},
"icon": {
"data": "ðŸª©",
"type": "emoji"
},
"max_lines": 1,
"text": "Party Time!",
"text_color": "#000000E6",
"type": "static_content"
}
},
{
"overlay_id": "caption:good_morning",
"source": "remote",
"daily_start_hour": 5,
"daily_end_hour": 10,
"caption": {
"background": {
"colors": [
"#EF7402",
"#EABF0F"
]
},
"icon": {
"data": "â˜€ï¸",
"type": "emoji"
},
"max_lines": 1,
"text": "Good morning",
"text_color": "#FFFFFFE5",
"type": "static_content"
}
},
{
"overlay_id": "caption:goodnight",
"source": "remote",
"daily_start_hour": 19.5,
"daily_end_hour": 24,
"caption": {
"background": {
"colors": [
"#370C6F",
"#575CD4"
]
},
"icon": {
"data": "ðŸŒ™",
"type": "emoji"
},
"max_lines": 1,
"text": "Goodnight",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:ootd",
"source": "remote",
"caption": {
"background": {
"colors": [
"#FFFFFF",
"#DBDBDB"
]
},
"icon": {
"data": "ðŸ•¶",
"type": "emoji"
},
"max_lines": 1,
"text": "OOTD",
"text_color": "#101010E6",
"type": "static_content"
}
},
{
"overlay_id": "caption:miss_you",
"source": "remote",
"caption": {
"background": {
"colors": [
"#EC0C00",
"#FF493F"
]
},
"icon": {
"data": "ðŸ¥°",
"type": "emoji"
},
"max_lines": 1,
"text": "Miss you",
"text_color": "#FFFFFFDB",
"type": "static_content"
}
}
]
},
{
"section": "ðŸŽ¨ Decorative",
"items": [
{
"overlay_id": "caption:feeling_cute",
"source": "remote",
"caption": {
"background": {
"colors": [
"#F8BBD0",
"#E91E63"
]
},
"icon": {
"data": "ðŸŒ·",
"type": "emoji"
},
"max_lines": 1,
"text": "Feeling Cute",
"localized_text": {
"en": "Feeling Cute",
"vn": "Cáº£m tháº¥y dthw"
},
"text_color": "#FFFFFFE5",
"type": "static_content"
}
},
{
"overlay_id": "caption:cu",
"source": "remote",
"caption": {
"background": {
"colors": [
"#FFD6A5",
"#FFF1A8",
"#FFC4D6"
]
},
"max_lines": 1,
"text": "Cu ðŸŽ",
"text_color": "#633B24",
"type": "static_content"
}
},
{
"overlay_id": "caption:tuat",
"source": "remote",
"caption": {
"background": {
"colors": [
"#2C1A0E",
"#5D4037",
"#D7A86E"
]
},
"icon": {
"data": "ðŸ•",
"type": "emoji"
},
"max_lines": 1,
"text": "Tuáº¥t",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:wedding_time",
"source": "remote",
"caption": {
"background": {
"colors": [
"#FFE4E1",
"#E73C7E"
]
},
"icon": {
"data": "ðŸ’",
"type": "emoji"
},
"max_lines": 1,
"text": "Wedding Time!",
"localized_text": {
"en": "Wedding Time!",
"vn": "ÄÃ¡m cÆ°á»›i nÃ¨!"
},
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:cam_thay_hanh_phuc",
"source": "remote",
"caption": {
"background": {
"colors": [
"#EC407A",
"#F8BBD0"
]
},
"icon": {
"data": "ðŸ‡»ðŸ‡³",
"type": "emoji"
},
"max_lines": 1,
"text": "Cáº£m tháº¥y háº¡nh phÃºc",
"localized_text": {
"en": "Feeling Happy",
"vn": "Cáº£m tháº¥y háº¡nh phÃºc"
},
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:coffee_time",
"source": "remote",
"caption": {
"background": {
"colors": [
"#4E342E",
"#8D6E63"
]
},
"icon": {
"data": "â˜•",
"type": "emoji"
},
"max_lines": 1,
"text": "Coffee Time!",
"localized_text": {
"en": "Coffee Time!",
"vn": "Giá» uá»‘ng cÃ  phÃª!"
},
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:snake_vibes",
"source": "remote",
"caption": {
"background": {
"colors": [
"#2E7D32",
"#66BB6A"
]
},
"icon": {
"data": "ðŸ",
"type": "emoji"
},
"max_lines": 1,
"text": "Snake Vibes",
"localized_text": {
"en": "Snake Vibes",
"vn": "Cháº¥t ráº¯n"
},
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:mixue_time",
"source": "remote",
"caption": {
"background": {
"colors": [
"#FFF9C4",
"#F8BBD0"
]
},
"icon": {
"data": "ðŸ¦",
"type": "emoji"
},
"max_lines": 1,
"text": "Mixue Time!",
"localized_text": {
"en": "Mixue Time!",
"vn": "Giá» Mixue!"
},
"text_color": "#000000E6",
"type": "static_content"
}
},
{
"overlay_id": "caption:locket_time",
"source": "remote",
"caption": {
"background": {
"colors": [
"#ECEFF1",
"#B3E5FC"
]
},
"icon": {
"data": "ðŸ“·",
"type": "emoji"
},
"max_lines": 1,
"text": "Locket Time!",
"text_color": "#000000E6",
"type": "static_content"
}
},
{
"overlay_id": "caption:cinema_time",
"source": "remote",
"caption": {
"background": {
"colors": [
"#1A237E",
"#455A64"
]
},
"icon": {
"data": "ðŸŽ¬",
"type": "emoji"
},
"max_lines": 1,
"text": "Cinema Time!",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:dating_time",
"source": "remote",
"caption": {
"background": {
"colors": [
"#E91E63",
"#F44336"
]
},
"icon": {
"data": "ðŸ’•",
"type": "emoji"
},
"max_lines": 1,
"text": "Dating Time!",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:graduation_day",
"source": "remote",
"caption": {
"background": {
"colors": [
"#1A237E",
"#283593"
]
},
"icon": {
"data": "ðŸŽ“",
"type": "emoji"
},
"max_lines": 1,
"text": "Happy Graduation Day!",
"localized_text": {
"en": "Happy Graduation Day!",
"vn": "ChÃºc má»«ng tá»‘t nghiá»‡p!"
},
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:shopping_time",
"source": "remote",
"caption": {
"background": {
"colors": [
"#B3E5FC",
"#FFFFFF"
]
},
"icon": {
"data": "ðŸ›ï¸",
"type": "emoji"
},
"max_lines": 1,
"text": "Shopping Time!",
"localized_text": {
"en": "Shopping Time!",
"vn": "Giá» mua sáº¯m!"
},
"text_color": "#000000E6",
"type": "static_content"
}
},
{
"overlay_id": "caption:dinner_time",
"source": "remote",
"caption": {
"background": {
"colors": [
"#FFCCBC",
"#FF8A80"
]
},
"icon": {
"data": "ðŸ½ï¸",
"type": "emoji"
},
"max_lines": 1,
"text": "Dinner Time!",
"localized_text": {
"en": "Dinner Time!",
"vn": "Giá» Äƒn tá»‘i!"
},
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:chilling_time",
"source": "remote",
"caption": {
"background": {
"colors": [
"#E1BEE7",
"#F8BBD0"
]
},
"icon": {
"data": "ðŸŒ´",
"type": "emoji"
},
"max_lines": 1,
"text": "Chilling Time!",
"localized_text": {
"en": "Chilling Time!",
"vn": "Giá» thÆ° giÃ£n!"
},
"text_color": "#FFFFFFE6",
"type": "static_content"
}
}
]
},
{
"section": "ðŸŽ¨ Äá»™c láº¡ Ä‘á»i sá»‘ng",
"items": [
{
"overlay_id": "caption:xin_vinh_biet_cu",
"source": "remote",
"caption": {
"background": {
"colors": [
"#232526",
"#414345"
]
},
"icon": {
"data": "ðŸ•¯ï¸",
"type": "emoji"
},
"max_lines": 1,
"text": "Xin vÄ©nh biá»‡t cá»¥",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:chay_ngay_di",
"source": "remote",
"caption": {
"background": {
"colors": [
"#D31027",
"#EA384D"
]
},
"icon": {
"data": "ðŸƒðŸ’¨",
"type": "emoji"
},
"max_lines": 1,
"text": "Cháº¡y ngay Ä‘i",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:luc_nao_co_tien_thi_moi_di_a",
"source": "remote",
"caption": {
"background": {
"colors": [
"#0F2027",
"#203A43",
"#2C5364"
]
},
"icon": {
"data": "ðŸ’¸",
"type": "emoji"
},
"max_lines": 1,
"text": "LÃºc nÃ o cÃ³ tiá»n thÃ¬ má»›i Ä‘i Ã¡",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:cu_tu_tu_khoai_se_nhu",
"source": "remote",
"caption": {
"background": {
"colors": [
"#56AB2F",
"#A8E063"
]
},
"icon": {
"data": "ðŸ¥”",
"type": "emoji"
},
"max_lines": 1,
"text": "Cá»© tá»« tá»« khoai sáº½ nhá»«",
"text_color": "#000000E6",
"type": "static_content"
}
},
{
"overlay_id": "caption:kiem_tra_nhan_pham",
"source": "remote",
"caption": {
"background": {
"colors": [
"#654EA3",
"#EAAFC8"
]
},
"icon": {
"data": "ðŸŽ²",
"type": "emoji"
},
"max_lines": 1,
"text": "Kiá»ƒm tra nhÃ¢n pháº©m",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:doc_so_tai_khoan",
"source": "remote",
"caption": {
"background": {
"colors": [
"#1E90FF",
"#00D4FF"
]
},
"icon": {
"data": "ðŸ’³",
"type": "emoji"
},
"max_lines": 1,
"text": "Ä‘á»c sá»‘ tÃ i khoáº£n",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:ai_so_thi_di_ve",
"source": "remote",
"caption": {
"background": {
"colors": [
"#B71C1C",
"#FF5722"
]
},
"icon": {
"data": "ðŸƒ",
"type": "emoji"
},
"max_lines": 1,
"text": "ai sá»£ thÃ¬ Ä‘i vá»",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:con_cai_nit",
"source": "remote",
"caption": {
"background": {
"colors": [
"#D7CCC8",
"#8D6E63"
]
},
"icon": {
"data": "ðŸ§¶",
"type": "emoji"
},
"max_lines": 1,
"text": "cÃ²n cÃ¡i ná»‹t",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:canh_bao_co_hat",
"source": "remote",
"caption": {
"background": {
"colors": [
"#9C27B0",
"#E91E63"
]
},
"icon": {
"data": "ðŸŽ¤",
"type": "emoji"
},
"max_lines": 1,
"text": "cáº£nh bÃ¡o cÃ³ hÃ¡t",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:than_chua_ma_don",
"source": "remote",
"caption": {
"background": {
"colors": [
"#607D8B",
"#37474F"
]
},
"icon": {
"data": "ðŸ˜”",
"type": "emoji"
},
"max_lines": 1,
"text": "ThÃ¢n chÆ°a mÃ  dá»¡n",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:ai_muon",
"source": "remote",
"caption": {
"background": {
"colors": [
"#E91E63",
"#F44336"
]
},
"icon": {
"data": "ðŸ¤”",
"type": "emoji"
},
"max_lines": 1,
"text": "Ai mÆ°á»£n?",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:hay_ra_de_qua_a",
"source": "remote",
"caption": {
"background": {
"colors": [
"#FFF59D",
"#80DEEA"
]
},
"icon": {
"data": "ðŸ¥º",
"type": "emoji"
},
"max_lines": 1,
"text": "Hay ra dáº» quÃ¡ Ã !",
"text_color": "#000000E6",
"type": "static_content"
}
},
{
"overlay_id": "caption:giam_suc_manh_con_tuong",
"source": "remote",
"caption": {
"background": {
"colors": [
"#4CAF50",
"#00BCD4"
]
},
"icon": {
"data": "ðŸŽ®",
"type": "emoji"
},
"max_lines": 1,
"text": "Giáº£m sá»©c máº¡nh con tÆ°á»›ng",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:mac_co_qua_hai_oi",
"source": "remote",
"caption": {
"background": {
"colors": [
"#FFB74D",
"#F8BBD0"
]
},
"icon": {
"data": "ðŸ˜­",
"type": "emoji"
},
"max_lines": 1,
"text": "Máº¯c cá»¡ quÃ¡ hai Æ¡i",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:minh_la_lop",
"source": "remote",
"caption": {
"background": {
"colors": [
"#263238",
"#455A64"
]
},
"icon": {
"data": "ðŸ›ž",
"type": "emoji"
},
"max_lines": 1,
"text": "MÃ¬nh lÃ  lá»‘p",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:dep_trai_co_gi_sai",
"source": "remote",
"caption": {
"background": {
"colors": [
"#FF5722",
"#FFC107"
]
},
"icon": {
"data": "ðŸ˜Ž",
"type": "emoji"
},
"max_lines": 1,
"text": "Äáº¹p trai cÃ³ gÃ¬ sai",
"text_color": "#000000E6",
"type": "static_content"
}
},
{
"overlay_id": "caption:mong_ton_hoa_sen",
"source": "remote",
"caption": {
"background": {
"colors": [
"#D8B4E2",
"#F8BBD0"
]
},
"icon": {
"data": "ðŸª·",
"type": "emoji"
},
"max_lines": 1,
"text": "Mong tÃ´n hoa sen tháº¥y cáº£nh nÃ y",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:dam_nhau_khong",
"source": "remote",
"caption": {
"background": {
"colors": [
"#E53935",
"#FF7043"
]
},
"icon": {
"data": "ðŸ¥Š",
"type": "emoji"
},
"max_lines": 1,
"text": "Ä‘áº¥m nhau khÃ´ng",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:sieu_cap_ba_khi",
"source": "remote",
"caption": {
"background": {
"colors": [
"#EC407A",
"#F44336"
]
},
"icon": {
"data": "ðŸ‰",
"type": "emoji"
},
"max_lines": 1,
"text": "siÃªu cáº¥p bÃ¡ khÃ­",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:du_an_ma",
"source": "remote",
"caption": {
"background": {
"colors": [
"#263238",
"#455A64"
]
},
"icon": {
"data": "ðŸ‘»",
"type": "emoji"
},
"max_lines": 1,
"text": "dá»± Ã¡n ma",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:doi_roi",
"source": "remote",
"caption": {
"background": {
"colors": [
"#FF5F6D",
"#FFC371"
]
},
"icon": {
"data": "ðŸ˜¤",
"type": "emoji"
},
"max_lines": 1,
"text": "Dá»—i rá»“i",
"text_color": "#FFFFFF",
"type": "static_content"
}
},
{
"overlay_id": "caption:dang_ban_tuong_tu",
"source": "remote",
"caption": {
"background": {
"colors": [
"#1A2980",
"#26D0CE"
]
},
"icon": {
"data": "ðŸ’­",
"type": "emoji"
},
"max_lines": 1,
"text": "Äang báº­n tÆ°Æ¡ng tÆ°",
"text_color": "#FFFFFF",
"type": "static_content"
}
},
{
"overlay_id": "caption:mo_hon_nhung_tam_hien",
"source": "remote",
"caption": {
"background": {
"colors": [
"#FFB75E",
"#ED8F03"
]
},
"icon": {
"data": "ðŸ¤",
"type": "emoji"
},
"max_lines": 1,
"text": "Má» há»—n nhÆ°ng tÃ¢m hiá»n",
"text_color": "#FFFFFF",
"type": "static_content"
}
},
{
"overlay_id": "caption:muon_duoc_om",
"source": "remote",
"caption": {
"background": {
"colors": [
"#FF9A9E",
"#FECFEF"
]
},
"icon": {
"data": "ðŸ«‚",
"type": "emoji"
},
"max_lines": 1,
"text": "Muá»‘n Ä‘Æ°á»£c Ã´m",
"text_color": "#FFFFFF",
"type": "static_content"
}
}
]
},
{
"section": "ðŸŽ¨ Trend TikTok (36 Caption)",
"items": [
{
"overlay_id": "caption:hoi_chieu_troi_mua",
"source": "remote",
"caption": {
"background": {
"colors": [
"#546E7A",
"#263238"
]
},
"icon": {
"data": "ðŸŒ§ï¸",
"type": "emoji"
},
"max_lines": 1,
"text": "Há»“i chiá»u trá»i mÆ°a...",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:con_vien_la_lan",
"source": "remote",
"caption": {
"background": {
"colors": [
"#12C2E9",
"#F64F59"
]
},
"icon": {
"data": "ðŸ‚",
"type": "emoji"
},
"max_lines": 1,
"text": "cÃ´n viÃªn lÃ¡ lÃ n",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:gian_dang_iu_hong",
"source": "remote",
"caption": {
"background": {
"colors": [
"#3E2723",
"#6D4C41",
"#A1887F"
]
},
"icon": {
"data": "ðŸª³",
"type": "emoji"
},
"max_lines": 1,
"text": "GiÃ¡n Ä‘Ã¡ng iu hong",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:nau_xoi",
"source": "remote",
"caption": {
"background": {
"colors": [
"#7B1FA2",
"#E91E63",
"#FFB74D"
]
},
"icon": {
"data": "ðŸ™€",
"type": "emoji"
},
"max_lines": 1,
"text": "Náº¥u xÃ³i",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:co_tien_lam_phien_thien_ha",
"source": "remote",
"caption": {
"background": {
"colors": [
"#0F0C29",
"#302B63",
"#F7971E",
"#FFD200"
]
},
"icon": {
"data": "ðŸ’°",
"type": "emoji"
},
"max_lines": 1,
"text": "CÃ³ tiá»n lÃ m phiá»n thiÃªn háº¡",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:nguoi_im_lang_gap_nguoi_hay_noi",
"source": "remote",
"caption": {
"background": {
"colors": [
"#232526",
"#414345",
"#6C7A89",
"#B0BEC5"
]
},
"icon": {
"data": "ðŸ¤",
"type": "emoji"
},
"max_lines": 1,
"text": "NgÆ°á»i im láº·ng gáº·p ngÆ°á»i hay nÃ³i",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:roi_let_luon",
"source": "remote",
"caption": {
"background": {
"colors": [
"#FF9A9E",
"#FECFEF",
"#FBC2EB",
"#A6C1EE"
]
},
"icon": {
"data": "ðŸ’…",
"type": "emoji"
},
"max_lines": 1,
"text": "rá»“i lÃ©t luÃ´n",
"text_color": "#000000E6",
"type": "static_content"
}
},
{
"overlay_id": "caption:roi_gay_luon",
"source": "remote",
"caption": {
"background": {
"colors": [
"#FF6EC7",
"#7873F5",
"#4ADEDE",
"#FFE66D"
]
},
"icon": {
"data": "ðŸŒˆ",
"type": "emoji"
},
"max_lines": 1,
"text": "rá»“i gay luÃ´n",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:tuyet_doi_khong_nghe",
"source": "remote",
"caption": {
"background": {
"colors": [
"#FF416C",
"#FF4B2B"
]
},
"icon": {
"data": "ðŸ™‰",
"type": "emoji"
},
"max_lines": 1,
"text": "Tuyá»‡t Ä‘á»‘i khÃ´ng nghe",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:cha_nay_tu_luyen_ghe",
"source": "remote",
"caption": {
"background": {
"colors": [
"#FFDEE9",
"#B5FFFC",
"#FAD0C4",
"#FFD1FF"
]
},
"icon": {
"data": "ðŸªž",
"type": "emoji"
},
"max_lines": 1,
"text": "Cha nÃ y tá»± luyáº¿n ghÃª",
"text_color": "#000000E6",
"type": "static_content"
}
},
{
"overlay_id": "caption:co_bien_co_bien",
"source": "remote",
"caption": {
"background": {
"colors": [
"#FF512F",
"#F09819",
"#FFD200"
]
},
"icon": {
"data": "ðŸš¨",
"type": "emoji"
},
"max_lines": 1,
"text": "CÃ³ biáº¿n cÃ³ biáº¿n",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:hong_drama",
"source": "remote",
"caption": {
"background": {
"colors": [
"#8A2387",
"#E94057",
"#F27121"
]
},
"icon": {
"data": "ðŸ¿",
"type": "emoji"
},
"max_lines": 1,
"text": "HÃ³ng drama",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:cuoi_vcl_m_oi",
"source": "remote",
"caption": {
"background": {
"colors": [
"#F7971E",
"#FFD200",
"#FFEE58"
]
},
"icon": {
"data": "ðŸ˜‚",
"type": "emoji"
},
"max_lines": 1,
"text": "CÆ°á»i vcl m oi",
"text_color": "#000000E6",
"type": "static_content"
}
},
{
"overlay_id": "caption:vl_m_oi",
"source": "remote",
"caption": {
"background": {
"colors": [
"#1F1C2C",
"#928DAB",
"#C9D6FF"
]
},
"icon": {
"data": "ðŸ˜³",
"type": "emoji"
},
"max_lines": 1,
"text": "vl m Æ¡i?",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:noi_het_bi_mat_thi_co_yeu_hong",
"source": "remote",
"caption": {
"background": {
"colors": [
"#EE9CA7",
"#FFDDE1",
"#C6FFDD",
"#FBD786"
]
},
"icon": {
"data": "ðŸ¤«",
"type": "emoji"
},
"max_lines": 1,
"text": "NÃ³i háº¿t bá»‹ máº­t thÃ¬ cÃ³ yÃªu hong",
"text_color": "#000000E6",
"type": "static_content"
}
},
{
"overlay_id": "caption:flex_den_hoi_tho_cuoi",
"source": "remote",
"caption": {
"background": {
"colors": [
"#F7971E",
"#FFD200"
]
},
"icon": {
"data": "ðŸ’Ž",
"type": "emoji"
},
"max_lines": 1,
"text": "Flex Ä‘áº¿n hÆ¡i thá»Ÿ cuá»‘i",
"text_color": "#000000E6",
"type": "static_content"
}
},
{
"overlay_id": "caption:overthinking_vai_chuong",
"source": "remote",
"caption": {
"background": {
"colors": [
"#2C3E50",
"#4CA1AF"
]
},
"icon": {
"data": "ðŸ¤¯",
"type": "emoji"
},
"max_lines": 1,
"text": "Overthinking vai chÆ°á»Ÿng",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:chan_bo_may_di",
"source": "remote",
"caption": {
"background": {
"colors": [
"#870000",
"#190A05"
]
},
"icon": {
"data": "ðŸ™„",
"type": "emoji"
},
"max_lines": 1,
"text": "Chan bá»‘ mÃ y Ä‘i",
"text_color": "#FFFFFF",
"type": "static_content"
}
},
{
"overlay_id": "caption:oach_xa_lach",
"source": "remote",
"caption": {
"background": {
"colors": [
"#11998E",
"#38EF7D"
]
},
"icon": {
"data": "ðŸ¥¬",
"type": "emoji"
},
"max_lines": 1,
"text": "oÃ¡ch xÃ  lÃ¡ch",
"text_color": "#FFFFFF",
"type": "static_content"
}
},
{
"overlay_id": "caption:lai_phai_lo",
"source": "remote",
"caption": {
"background": {
"colors": [
"#FBD3E9",
"#BB377D",
"#6A0572"
]
},
"icon": {
"data": "ðŸ’”",
"type": "emoji"
},
"max_lines": 1,
"text": "láº¡i pháº£i lá»",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:ua_alo_1",
"source": "remote",
"caption": {
"background": {
"colors": [
"#8E2DE2",
"#4A00E0"
]
},
"icon": {
"data": "ðŸ“ž",
"type": "emoji"
},
"max_lines": 1,
"text": "á»¦a alo",
"text_color": "#FFFFFF",
"type": "static_content"
}
},
{
"overlay_id": "caption:ke_chuyen_nghe_choi",
"source": "remote",
"caption": {
"background": {
"colors": [
"#8A2387",
"#E94057"
]
},
"icon": {
"data": "ðŸ¿",
"type": "emoji"
},
"max_lines": 1,
"text": "Ká»ƒ chuyá»‡n nghe chÆ¡i",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:hom_nay_toi_buon",
"source": "remote",
"caption": {
"background": {
"colors": [
"#141E30",
"#243B55"
]
},
"icon": {
"data": "ðŸ¥€",
"type": "emoji"
},
"max_lines": 1,
"text": "hÃ´m nay tÃ´i buá»“n",
"text_color": "#FFFFFF",
"type": "static_content"
}
},
{
"overlay_id": "caption:xinh_dep_tuyet_voi",
"source": "remote",
"caption": {
"background": {
"colors": [
"#FC5C7D",
"#6A82FB"
]
},
"icon": {
"data": "ðŸ’…",
"type": "emoji"
},
"max_lines": 1,
"text": "Xinh Ä‘áº¹p tuyá»‡t vá»i",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:tram_cam_nhe",
"source": "remote",
"caption": {
"background": {
"colors": [
"#1F1C2C",
"#928DAB"
]
},
"icon": {
"data": "ðŸ« ",
"type": "emoji"
},
"max_lines": 1,
"text": "Tráº§m cáº£m nháº¹",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:chua_du_wow",
"source": "remote",
"caption": {
"background": {
"colors": [
"#FF5349",
"#EB0C00"
]
},
"icon": {
"data": "â­",
"type": "emoji"
},
"max_lines": 1,
"text": "ChÆ°a Ä‘á»§ wow",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:boc_trung_sit_rit",
"source": "remote",
"caption": {
"background": {
"colors": [
"#9C27B0",
"#7B1FA2"
]
},
"icon": {
"data": "ðŸŽ",
"type": "emoji"
},
"max_lines": 1,
"text": "BÃ³c trÃºng sÃ­t rá»‹t",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:hen_lam_moi_xui_duoc_vay_a",
"source": "remote",
"caption": {
"background": {
"colors": [
"#00BCD4",
"#0097A7"
]
},
"icon": {
"data": "ðŸ˜…",
"type": "emoji"
},
"max_lines": 1,
"text": "HÃªn láº¯m má»›i xui Ä‘Æ°á»£c váº­y Ã¡",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:ra_duong_ne_moi_anh",
"source": "remote",
"caption": {
"background": {
"colors": [
"#2196F3",
"#1976D2"
]
},
"icon": {
"data": "ðŸ‘¤",
"type": "emoji"
},
"max_lines": 1,
"text": "Ra Ä‘Æ°á»ng ná»ƒ má»—i anh",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:cung_cung_di",
"source": "remote",
"caption": {
"background": {
"colors": [
"#FFC107",
"#FFA000"
]
},
"icon": {
"data": "ðŸš€",
"type": "emoji"
},
"max_lines": 1,
"text": "CÅ©ng cá»©ng Ä‘i",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:tuyet_doi_dien_anh",
"source": "remote",
"caption": {
"background": {
"colors": [
"#455A64",
"#263238"
]
},
"icon": {
"data": "ðŸ“·",
"type": "emoji"
},
"max_lines": 1,
"text": "Tuyá»‡t Ä‘á»‘i Ä‘iá»‡n áº£nh",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:du_ba_khi_chua",
"source": "remote",
"caption": {
"background": {
"colors": [
"#FF5722",
"#E64A19"
]
},
"icon": {
"data": "âš¡",
"type": "emoji"
},
"max_lines": 1,
"text": "Äá»§ bÃ¡ khÃ­ chÆ°a",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:ua_alo_2",
"source": "remote",
"caption": {
"background": {
"colors": [
"#9C27B0",
"#7B1FA2"
]
},
"icon": {
"data": "â“",
"type": "emoji"
},
"max_lines": 1,
"text": "á»¦a alo?",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:cai_gi_vay_troi",
"source": "remote",
"caption": {
"background": {
"colors": [
"#F44336",
"#D32F2F"
]
},
"icon": {
"data": "â—",
"type": "emoji"
},
"max_lines": 1,
"text": "CÃ¡i gÃ¬ váº­y trá»i",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:nay_la_het_cuu",
"source": "remote",
"caption": {
"background": {
"colors": [
"#607D8B",
"#455A64"
]
},
"icon": {
"data": "âŒ",
"type": "emoji"
},
"max_lines": 1,
"text": "NÃ y lÃ  háº¿t cá»©u",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:qua_la_dien_anh",
"source": "remote",
"caption": {
"background": {
"colors": [
"#26A69A",
"#00897B"
]
},
"icon": {
"data": "ðŸ“·",
"type": "emoji"
},
"max_lines": 1,
"text": "QuÃ¡ lÃ  Ä‘iá»‡n áº£nh",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
}
]
},
{
"section": "ðŸŽ¨ Gen Z Life ðŸ©»",
"items": [
{
"overlay_id": "caption:hao_han",
"source": "remote",
"caption": {
"background": {
"colors": [
"#114357",
"#F29492"
]
},
"icon": {
"data": "ðŸ—¡ï¸",
"type": "emoji"
},
"max_lines": 1,
"text": "Háº£o hÃ¡n",
"text_color": "#FFFFFF",
"type": "static_content"
}
},
{
"overlay_id": "caption:cam_lanh",
"source": "remote",
"caption": {
"background": {
"colors": [
"#2193B0",
"#6DD5ED"
]
},
"icon": {
"data": "ðŸ¤§",
"type": "emoji"
},
"max_lines": 1,
"text": "Cáº£m láº¡nh",
"text_color": "#FFFFFF",
"type": "static_content"
}
},
{
"overlay_id": "caption:bat_luc",
"source": "remote",
"caption": {
"background": {
"colors": [
"#2C3E50",
"#3498DB"
]
},
"icon": {
"data": "ðŸ³ï¸",
"type": "emoji"
},
"max_lines": 1,
"text": "Báº¥t lá»±c",
"text_color": "#FFFFFF",
"type": "static_content"
}
},
{
"overlay_id": "caption:xin_lui_duoc_chua",
"source": "remote",
"caption": {
"background": {
"colors": [
"#F6D365",
"#FDA085"
]
},
"icon": {
"data": "ðŸ¥º",
"type": "emoji"
},
"max_lines": 1,
"text": "Xin lÅ©i Ä‘Æ°á»£c chÆ°a",
"text_color": "#000000",
"type": "static_content"
}
},
{
"overlay_id": "caption:rot_nuoc_mat",
"source": "remote",
"caption": {
"background": {
"colors": [
"#1CB5E0",
"#000046"
]
},
"icon": {
"data": "ðŸ˜­",
"type": "emoji"
},
"max_lines": 1,
"text": "Rá»›t nÆ°á»›c máº¯t",
"text_color": "#FFFFFF",
"type": "static_content"
}
},
{
"overlay_id": "caption:guc_nga",
"source": "remote",
"caption": {
"background": {
"colors": [
"#3A1C71",
"#D76D77"
]
},
"icon": {
"data": "ðŸ“‰",
"type": "emoji"
},
"max_lines": 1,
"text": "Gá»¥c ngÃ£",
"text_color": "#FFFFFF",
"type": "static_content"
}
},
{
"overlay_id": "caption:tien_dinh",
"source": "remote",
"caption": {
"background": {
"colors": [
"#C33764",
"#1D2671"
]
},
"icon": {
"data": "ðŸŒªï¸",
"type": "emoji"
},
"max_lines": 1,
"text": "Tiá»n Ä‘Ã¬nh",
"text_color": "#FFFFFF",
"type": "static_content"
}
},
{
"overlay_id": "caption:che_manh",
"source": "remote",
"caption": {
"background": {
"colors": [
"#FF4E50",
"#F9D423"
]
},
"icon": {
"data": "ðŸ‘Ž",
"type": "emoji"
},
"max_lines": 1,
"text": "ChÃª máº¡nh",
"text_color": "#FFFFFF",
"type": "static_content"
}
},
{
"overlay_id": "caption:xinh_gai_an_phim_1",
"source": "remote",
"caption": {
"background": {
"colors": [
"#F77062",
"#FE5196"
]
},
"icon": {
"data": "ðŸ’…",
"type": "emoji"
},
"max_lines": 1,
"text": "Xinh gÃ¡i áº¥n phÃ­m 1",
"text_color": "#FFFFFF",
"type": "static_content"
}
},
{
"overlay_id": "caption:di_lam_vi_dam_me",
"source": "remote",
"caption": {
"background": {
"colors": [
"#FDC830",
"#F37335"
]
},
"icon": {
"data": "ðŸ¤¡",
"type": "emoji"
},
"max_lines": 1,
"text": "Äi lÃ m vÃ¬ Ä‘am mÃª",
"text_color": "#FFFFFF",
"type": "static_content"
}
}
]
},
{
"section": "ðŸŽ¨ Meme vui nhá»™n",
"items": [
{
"overlay_id": "caption:cuoi_xiu",
"source": "remote",
"caption": {
"background": {
"colors": [
"#FFEB3B",
"#FF9800"
]
},
"icon": {
"data": "ðŸ˜Ž",
"type": "emoji"
},
"max_lines": 1,
"text": "CÆ°á»i xá»‰u",
"text_color": "#000000E6",
"type": "static_content"
}
},
{
"overlay_id": "caption:toang_that_roi",
"source": "remote",
"caption": {
"background": {
"colors": [
"#F44336",
"#B71C1C"
]
},
"icon": {
"data": "ðŸ‰",
"type": "emoji"
},
"max_lines": 1,
"text": "Toang tháº­t rá»“i",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:toi_roi_toi_roi",
"source": "remote",
"caption": {
"background": {
"colors": [
"#673AB7",
"#512DA8"
]
},
"icon": {
"data": "â—",
"type": "emoji"
},
"max_lines": 1,
"text": "Tá»›i rá»“i tá»›i rá»“i",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:khong_the_tin_noi",
"source": "remote",
"caption": {
"background": {
"colors": [
"#00BCD4",
"#0097A7"
]
},
"icon": {
"data": "â“",
"type": "emoji"
},
"max_lines": 1,
"text": "KhÃ´ng thá»ƒ tin ná»•i",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
}
]
},
{
"section": "ðŸŽ¨ Äá»i sá»‘ng",
"items": [
{
"overlay_id": "caption:ngay_moi_vui_ve",
"source": "remote",
"caption": {
"background": {
"colors": [
"#4CAF50",
"#2E7D32"
]
},
"icon": {
"data": "â˜€ï¸",
"type": "emoji"
},
"max_lines": 1,
"text": "NgÃ y má»›i vui váº»",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:ngu_ngon",
"source": "remote",
"caption": {
"background": {
"colors": [
"#3F51B5",
"#1A237E"
]
},
"icon": {
"data": "ðŸŒ™",
"type": "emoji"
},
"max_lines": 1,
"text": "Ngá»§ ngon",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:an_com_chua",
"source": "remote",
"caption": {
"background": {
"colors": [
"#FF9800",
"#F57C00"
]
},
"icon": {
"data": "ðŸ½ï¸",
"type": "emoji"
},
"max_lines": 1,
"text": "Ä‚n cÆ¡m chÆ°a?",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:di_choi_khong",
"source": "remote",
"caption": {
"background": {
"colors": [
"#E91E63",
"#C2185B"
]
},
"icon": {
"data": "âœˆï¸",
"type": "emoji"
},
"max_lines": 1,
"text": "Äi chÆ¡i khÃ´ng?",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
}
]
},
{
"section": "ðŸŽ¨ Gen Z Slay",
"items": [
{
"overlay_id": "caption:tinh_hoa_hoi_tu",
"source": "remote",
"caption": {
"background": {
"colors": [
"#FFD700",
"#FF8C00"
]
},
"icon": {
"data": "âœ¨",
"type": "emoji"
},
"max_lines": 1,
"text": "Tinh hoa há»™i tá»¥",
"text_color": "#000000E6",
"type": "static_content"
}
},
{
"overlay_id": "caption:phu_tinh_khong_phu_ban",
"source": "remote",
"caption": {
"background": {
"colors": [
"#8E2DE2",
"#4A00E0"
]
},
"icon": {
"data": "ðŸ•¶ï¸",
"type": "emoji"
},
"max_lines": 1,
"text": "Phá»¥ tÃ¬nh khÃ´ng phá»¥ báº£n",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:ngoan_xinh_yeu",
"source": "remote",
"caption": {
"background": {
"colors": [
"#FFAFBD",
"#FFC3A0"
]
},
"icon": {
"data": "ðŸŒ¸",
"type": "emoji"
},
"max_lines": 1,
"text": "Ngoan xinh yÃªu cá»§a ai?",
"text_color": "#000000E6",
"type": "static_content"
}
},
{
"overlay_id": "caption:nhin_la_biet_uy_tin",
"source": "remote",
"caption": {
"background": {
"colors": [
"#2980B9",
"#2C3E50"
]
},
"icon": {
"data": "ðŸ‘Œ",
"type": "emoji"
},
"max_lines": 1,
"text": "NhÃ¬n lÃ  biáº¿t uy tÃ­n",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
}
]
},
{
"section": "ðŸŽ¨ Báº¥t á»•n & KhÃ³ Ä‘á»¡",
"items": [
{
"overlay_id": "caption:luon_vui_tuoi",
"source": "remote",
"caption": {
"background": {
"colors": [
"#00F2FE",
"#4FACFE"
]
},
"icon": {
"data": "ðŸ¤¡",
"type": "emoji"
},
"max_lines": 1,
"text": "LuÃ´n vui tÆ°Æ¡i",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:bat_on_that_su",
"source": "remote",
"caption": {
"background": {
"colors": [
"#636363",
"#A2AB58"
]
},
"icon": {
"data": "ðŸ« ",
"type": "emoji"
},
"max_lines": 1,
"text": "Báº¥t á»•n tháº­t sá»±",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:khong_cam_xuc",
"source": "remote",
"caption": {
"background": {
"colors": [
"#434343",
"#000000"
]
},
"icon": {
"data": "ðŸ—¿",
"type": "emoji"
},
"max_lines": 1,
"text": "KhÃ´ng cáº£m xÃºc",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:phu_huynh_dung_xem",
"source": "remote",
"caption": {
"background": {
"colors": [
"#FF0844",
"#FFB199"
]
},
"icon": {
"data": "ðŸ™ˆ",
"type": "emoji"
},
"max_lines": 1,
"text": "Phá»¥ huynh Ä‘á»«ng xem",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
}
]
},
{
"section": "ðŸŽ¨ Check VAR & HÃ³ng há»›t",
"items": [
{
"overlay_id": "caption:check_var",
"source": "remote",
"caption": {
"background": {
"colors": [
"#11998E",
"#38EF7D"
]
},
"icon": {
"data": "ðŸ“º",
"type": "emoji"
},
"max_lines": 1,
"text": "Check VAR liá»n",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:qua_nhieu_su_de_thuong",
"source": "remote",
"caption": {
"background": {
"colors": [
"#F38181",
"#FCE38A"
]
},
"icon": {
"data": "ðŸŽ€",
"type": "emoji"
},
"max_lines": 1,
"text": "QuÃ¡ nhiá»u sá»± dá»… thÆ°Æ¡ng",
"text_color": "#000000E6",
"type": "static_content"
}
},
{
"overlay_id": "caption:mac_bay_tinh_yeu",
"source": "remote",
"caption": {
"background": {
"colors": [
"#EE9CA7",
"#FFDDE1"
]
},
"icon": {
"data": "ðŸ’˜",
"type": "emoji"
},
"max_lines": 1,
"text": "Máº¯c báº«y tÃ¬nh yÃªu",
"text_color": "#000000E6",
"type": "static_content"
}
},
{
"overlay_id": "caption:song_gio_phu_doi_trai",
"source": "remote",
"caption": {
"background": {
"colors": [
"#3A1C71",
"#D76D77"
]
},
"icon": {
"data": "ðŸŒªï¸",
"type": "emoji"
},
"max_lines": 1,
"text": "SÃ³ng giÃ³ phá»§ Ä‘á»i trai",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
}
]
},
{
"section": "ðŸŽ¨ GÃ³c Deadline & Äi LÃ m",
"items": [
{
"overlay_id": "caption:deadline_ruot",
"source": "remote",
"caption": {
"background": {
"colors": [
"#ED213A",
"#93291E"
]
},
"icon": {
"data": "ðŸ”¥",
"type": "emoji"
},
"max_lines": 1,
"text": "Deadline dÃ­ tá»¥t quáº§n",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:ca_o_ran_doc",
"source": "remote",
"caption": {
"background": {
"colors": [
"#0F2027",
"#1B5E20",
"#66BB6A"
]
},
"icon": {
"data": "ðŸ",
"type": "emoji"
},
"max_lines": 1,
"text": "Cáº£ á»• ráº¯n Ä‘á»™c",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:tien_dau_ma_tieu",
"source": "remote",
"caption": {
"background": {
"colors": [
"#11998E",
"#38EF7D"
]
},
"icon": {
"data": "ðŸ’¸",
"type": "emoji"
},
"max_lines": 1,
"text": "Tiá»n Ä‘Ã¢u mÃ  tiÃªu",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
},
{
"overlay_id": "caption:nghien_cuu_khoa_hoc",
"source": "remote",
"caption": {
"background": {
"colors": [
"#0F2027",
"#2C5364"
]
},
"icon": {
"data": "â˜•",
"type": "emoji"
},
"max_lines": 1,
"text": "Cáº§n náº¡p cafein gáº¥p",
"text_color": "#FFFFFFE6",
"type": "static_content"
}
}
]
}
])
});
var respHeaders = Object.assign({}, (typeof $response !== "undefined" && $response && $response.headers) || {});
["Content-Encoding", "content-encoding", "Content-Length", "content-length", "Transfer-Encoding", "transfer-encoding", "ETag", "etag"].forEach(function(h) {
  delete respHeaders[h];
});
respHeaders["Content-Type"] = "application/json; charset=utf-8";
$done({
  status: 200,
  headers: respHeaders,
  body: JSON.stringify(obj)
});


