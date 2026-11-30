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
obj.entries = obj.entries || {};
obj.entries.cache_ttl_seconds = "0";
obj.entries.client_cache_ttl_sec = "0";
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
remove_ads: "enabled",
video: "enabled",
custom_widget_frames: "enabled",
streak_recovery: "enabled",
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
profile_customization: "enabled"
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
filters: false,
interval: 2592000,
profile_banner: true
}),
android_subscribe_gold_button_enabled: "false",
profile_badge_visible: "true",
lunar_new_year_app_icon_enabled: "true"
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
Object.assign(obj.entries, {
live_photos: JSON.stringify({
capture: true,
video: true,
viewing: true,
catch_up: true,
widget_looping_mode: "never"
}),
camera_filter_config: (function() {
    function makePhotoboothFilter(id, name, imageUrl, colors, category, options = {}) {
        const {prompt = id, tintColor = colors[0], sfSymbol = "camera.filters", filterType = "cutout", overlay = true} = options;
        return {
            uid: id,
            id: id,
            name: name,
            category: category,
            prompt: prompt,
            style: "cutout",
            type: "normal",
            filterType: filterType,
            overlay: overlay,
            imageUrl: imageUrl,
            iconUrl: imageUrl,
            overlayImageUrl: imageUrl,
            overlayImageURL: imageUrl,
            tintColor: tintColor,
            colors: colors,
            captureButtonColors: colors,
            icon: {url: imageUrl, iconUrl: imageUrl, remoteImage: imageUrl, sfSymbol: sfSymbol, symbol: sfSymbol, emoji: ""},
            outputUrl: null,
            productUrl: null,
            textColor: "#FFFFFF",
            referenceImages: []
        };
    }
    var photobooth2Filters = [
        makePhotoboothFilter("pb_khung2_soulmate", "Soulmate", "https://locket.dinhduyvinh.tech/images/pb_khung2_soulmate.png", ["#353535", "#D6CBB8"], "PhotoBooth 2 ảnh", { sfSymbol: "heart.fill" }),
        makePhotoboothFilter("pb_khung2_monkey", "Đôi Bạn Monkey", "https://locket.dinhduyvinh.tech/images/pb_khung2_monkey.png", ["#514D29", "#A77B56"], "Khung 2 ảnh", { sfSymbol: "face.smiling.fill" }),
        makePhotoboothFilter("pb_khung2_love_postcard", "Love Postcard", "https://locket.dinhduyvinh.tech/images/pb_khung2_love_postcard.png", ["#673C52", "#DAB8C8"], "PhotoBooth 2 ảnh", { sfSymbol: "envelope.fill" }),
        makePhotoboothFilter("pb_khung2_camera_pic", "Camera Kỷ Niệm", "https://locket.dinhduyvinh.tech/images/pb_khung2_camera_pic.png", ["#11182C", "#CBD0D9"], "PhotoBooth 2 ảnh", { sfSymbol: "camera.fill" }),
        makePhotoboothFilter("pb_khung2_anhdep", "Hai Tấm Xinh Xinh", "https://locket.dinhduyvinh.tech/images/pb_khung2_anhdep.png", ["#7F0000", "#D9A0A0"], "PhotoBooth 2 ảnh", { sfSymbol: "camera.fill" }),
        makePhotoboothFilter("pb_khung2_anhco", "Ký Ức Polaroid", "https://locket.dinhduyvinh.tech/images/pb_khung2_anhco.png", ["#303030", "#D6D3CE"], "PhotoBooth 2 ảnh", { sfSymbol: "photo.on.rectangle" }),
        makePhotoboothFilter("pb_khung2_di_choi_thoi", "Hẹn Nhau Đi Chơi", "https://locket.dinhduyvinh.tech/images/pb_khung2_di_choi_thoi.png", ["#9B292D", "#EAD4B5"], "PhotoBooth 2 ảnh", { sfSymbol: "camera.fill" }),
        makePhotoboothFilter("pb_khung2_len_do", "Lên Đồ Đi Chơi", "https://locket.dinhduyvinh.tech/images/pb_khung2_len_do.png", ["#300020", "#B01060"], "PhotoBooth 2 ảnh", { sfSymbol: "tshirt.fill" }),
        makePhotoboothFilter("pb_khung2_tin_nong", "Tin Nóng Hôm Nay", "https://locket.dinhduyvinh.tech/images/pb_khung2_tin_nong.png", ["#E0C080", "#F0D8B0"], "PhotoBooth 2 ảnh", { sfSymbol: "newspaper.fill" }),
        makePhotoboothFilter("pb_khung2_thang_ngay_ben_nhau", "Tháng Ngày Bên Nhau", "https://locket.dinhduyvinh.tech/images/pb_khung2_thang_ngay_ben_nhau.png", ["#C00000", "#F02000"], "PhotoBooth 2 ảnh", { sfSymbol: "heart.fill" }),
        makePhotoboothFilter("pb_khung2_may_anh", "Góc Máy Thanh Xuân", "https://locket.dinhduyvinh.tech/images/pb_khung2_may_anh.png", ["#77776F", "#D1CEC1"], "PhotoBooth 2 ảnh", { sfSymbol: "camera.fill" }),
        makePhotoboothFilter("pb_khung2_ki_niem", "Kỷ Niệm Chúng Mình", "https://locket.dinhduyvinh.tech/images/pb_khung2_ki_niem.png", ["#E080F0", "#F0B0F0"], "PhotoBooth 2 ảnh", { sfSymbol: "photo.on.rectangle" }),
        makePhotoboothFilter("pb_khung2_khi_tinh_iu_den", "Khi Tình Yêu Đến", "https://locket.dinhduyvinh.tech/images/pb_khung2_khi_tinh_iu_den.png", ["#0040E0", "#70A0F0"], "PhotoBooth 2 ảnh", { sfSymbol: "heart.fill" }),
        makePhotoboothFilter("pb_khung2_khi_e_vang", "Khi Em Vắng Anh", "https://locket.dinhduyvinh.tech/images/pb_khung2_khi_e_vang.png", ["#252525", "#E5E5E5"], "PhotoBooth 2 ảnh", { sfSymbol: "heart" }),
        makePhotoboothFilter("pb_khung2_dieu_em_uoc_ao", "Điều Em Ước Ao", "https://locket.dinhduyvinh.tech/images/pb_khung2_dieu_em_uoc_ao.png", ["#B66ABB", "#EAD4E9"], "PhotoBooth 2 ảnh", { sfSymbol: "star.fill" }),
        makePhotoboothFilter("pb_khung2_thelove", "The Love Times", "https://locket.dinhduyvinh.tech/images/pb_khung2_thelove.png", ["#111111", "#EAEAEA"], "PhotoBooth 2 ảnh", { sfSymbol: "newspaper.fill" }),
        makePhotoboothFilter("pb_khung2_outfit", "Outfit Check", "https://locket.dinhduyvinh.tech/images/pb_khung2_outfit.png", ["#2C2C2C", "#D8C6A3"], "PhotoBooth 2 ảnh", { sfSymbol: "tshirt.fill" }),
        makePhotoboothFilter("pb_khung2_thu_tinh", "Thư Tình Ngọt Ngào", "https://locket.dinhduyvinh.tech/images/pb_khung2_thu_tinh.png", ["#F3C7CF", "#F8E4E8"], "PhotoBooth 2 ảnh", { sfSymbol: "envelope.fill" }),
    ];
    var photobooth3Filters = [
        makePhotoboothFilter("pb_khung3_photo_iphone", "Photo iPhone", "https://locket.dinhduyvinh.tech/images/pb_khung3_photo_iphone.png", ["#CAC9D2", "#EE7472"], "PhotoBooth 3 ảnh", { sfSymbol: "photo.on.rectangle.angled" }),
        makePhotoboothFilter("pb_khung3_polaroid2", "Polaroid Kỷ Niệm", "https://locket.dinhduyvinh.tech/images/pb_khung3_polaroid2.png", ["#32312E", "#B99A7F"], "PhotoBooth 3 ảnh", { sfSymbol: "photo.stack.fill" }),
        makePhotoboothFilter("pb_khung3_fruit", "Hội Trái Cây", "https://locket.dinhduyvinh.tech/images/pb_khung3_fruit.png", ["#E97B91", "#B9D89F"], "Khung 3 ảnh", { sfSymbol: "face.smiling.fill" }),
        makePhotoboothFilter("pb_khung3_da_bao", "Da Báo", "https://locket.dinhduyvinh.tech/images/pb_khung3_da_bao.png", ["#694C35", "#8C2834"], "PhotoBooth 3 ảnh", { sfSymbol: "camera.fill" }),
        makePhotoboothFilter("pb_khung3_mothaiba", "Một Hai Ba", "https://locket.dinhduyvinh.tech/images/pb_khung3_mothaiba.png", ["#7296BE", "#EACAD8"], "PhotoBooth 3 ảnh", { sfSymbol: "camera.fill" }),
        makePhotoboothFilter("pb_khung3_ngay_mai_tuoi_sang", "Ngày Mai Tươi Sáng", "https://locket.dinhduyvinh.tech/images/pb_khung3_ngay_mai_tuoi_sang.png", ["#242424", "#D9D9D9"], "PhotoBooth 3 ảnh", { sfSymbol: "sun.max.fill" }),
        makePhotoboothFilter("pb_khung3_memory", "Memory Lane", "https://locket.dinhduyvinh.tech/images/pb_khung3_memory.png", ["#103020", "#508060"], "PhotoBooth 3 ảnh", { sfSymbol: "photo.on.rectangle" }),
        makePhotoboothFilter("pb_khung3_Vinyl", "Vinyl Memories 🎵", "https://locket.dinhduyvinh.tech/images/pb_khung3_Vinyl.png", ["#581C24", "#A33A42"], "PhotoBooth 3 ảnh", { sfSymbol: "music.note" }),
        makePhotoboothFilter("pb_khung3_Polaroid", "Polaroid Nhật Ký 📸", "https://locket.dinhduyvinh.tech/images/pb_khung3_Polaroid.png", ["#DC2626", "#F5F5F5"], "PhotoBooth 3 ảnh", { sfSymbol: "camera.fill" }),
        makePhotoboothFilter("pb_khung3_photodump", "Photo Dump Hôm Nay ✨", "https://locket.dinhduyvinh.tech/images/pb_khung3_photodump.png", ["#C49A6C", "#F5DEB3"], "PhotoBooth 3 ảnh", { sfSymbol: "photo.on.rectangle" }),
        makePhotoboothFilter("pb_khung3_hoi_ban_than", "Hội Bạn Thân", "https://locket.dinhduyvinh.tech/images/pb_khung3_hoi_ban_than.png", ["#A0B060", "#F0C0C0"], "PhotoBooth 3 ảnh", { sfSymbol: "person.3.fill" }),
        makePhotoboothFilter("pb_khung3_hen_nha", "Hẹn Nhau Nha", "https://locket.dinhduyvinh.tech/images/pb_khung3_hen_nha.png", ["#E0B0B0", "#F0A0A0"], "PhotoBooth 3 ảnh", { sfSymbol: "heart.fill" }),
        makePhotoboothFilter("pb_khung3_love_so_much", "Love So Much", "https://locket.dinhduyvinh.tech/images/pb_khung3_love_so_much.png", ["#7A0010", "#C0182B"], "PhotoBooth 3 ảnh", { sfSymbol: "heart.fill" }),
    ];
    var singleFrameFilters = [
        makePhotoboothFilter("pb_khung1_mona_lisa", "Mona Lisa", "https://locket.dinhduyvinh.tech/images/pb_khung1_mona_lisa.png", ["#5D512B", "#B5A06A"], "Khung 1 ảnh", { sfSymbol: "person.crop.rectangle.fill" }),
        makePhotoboothFilter("pb_khung1_locket_camera", "Locket Camera", "https://locket.dinhduyvinh.tech/images/pb_khung1_locket_camera.png", ["#202020", "#E7B439"], "Khung 1 ảnh", { sfSymbol: "camera.fill" }),
        makePhotoboothFilter("pb_khung1_spotifyPC", "Spotify PC", "https://locket.dinhduyvinh.tech/images/pb_khung1_spotifyPC.png", ["#23282B", "#22C55E"], "Khung 1 ảnh", { sfSymbol: "music.note" }),
        makePhotoboothFilter("pb_khung1_spotify_hong", "Spotify Hồng", "https://locket.dinhduyvinh.tech/images/pb_khung1_spotify_hong.png", ["#C83978", "#F5A8CC"], "Khung 1 ảnh", { sfSymbol: "music.note" }),
        makePhotoboothFilter("pb_khung1_camfuji", "Fuji Film", "https://locket.dinhduyvinh.tech/images/pb_khung1_camfuji.png", ["#161616", "#EAA32B"], "Khung 1 ảnh", { sfSymbol: "camera.fill" }),
        makePhotoboothFilter("pb_khung1_messi", "Messi Cúp", "https://locket.dinhduyvinh.tech/images/pb_khung1_messi.png", ["#258599", "#D5AF49"], "Khung 1 ảnh", { sfSymbol: "trophy.fill" }),
        makePhotoboothFilter("pb_khung1_ronaldo_cup", "Ronaldo Cúp", "https://locket.dinhduyvinh.tech/images/pb_khung1_ronaldo_cup.png", ["#A82432", "#C8CED3"], "Khung 1 ảnh", { sfSymbol: "trophy.fill" }),
        makePhotoboothFilter("pb_khung1_menu_ios", "Menu iOS", "https://locket.dinhduyvinh.tech/images/pb_khung1_menu_ios.png", ["#36343D", "#96909F"], "Khung 1 ảnh", { sfSymbol: "square.and.arrow.up" }),
        makePhotoboothFilter("pb_khung2_cuoi_vespa", "Cưới Vespa", "https://locket.dinhduyvinh.tech/images/pb_khung2_cuoi_vespa.png", ["#159AAF", "#F5E4CB"], "Khung 2 ảnh", { sfSymbol: "heart.fill" }),
        makePhotoboothFilter("pb_khung1_the_hinh", "Thể Hình 💪", "https://locket.dinhduyvinh.tech/images/pb_khung1_the_hinh.png", ["#6E4634", "#B58B6C"], "Khung 1 ảnh", { sfSymbol: "dumbbell.fill" }),
        makePhotoboothFilter("pb_khung1_iphone", "Now Playing", "https://locket.dinhduyvinh.tech/images/pb_khung1_iphone.png", ["#303A43", "#9AA9B2"], "Khung 1 ảnh", { sfSymbol: "music.note" }),
        makePhotoboothFilter("pb_khung1_tivi", "Ký Ức Màn Hình", "https://locket.dinhduyvinh.tech/images/pb_khung1_tivi.png", ["#686962", "#CBC4AD"], "Khung 1 ảnh", { sfSymbol: "tv.fill" }),
        makePhotoboothFilter("pb_khung1_the_gioi_cua_2_ta", "Thế Giới Của Hai Ta", "https://locket.dinhduyvinh.tech/images/pb_khung1_the_gioi_cua_2_ta.png", ["#222222", "#E5E5E5"], "Khung 1 ảnh", { sfSymbol: "heart.fill" }),
        makePhotoboothFilter("pb_khung1_selflove", "Self Love Club", "https://locket.dinhduyvinh.tech/images/pb_khung1_selflove.png", ["#383530", "#DED6C8"], "Khung 1 ảnh", { sfSymbol: "heart.fill" }),
        makePhotoboothFilter("pb_khung1_ptb", "MIXTAPE VOIL.1", "https://locket.dinhduyvinh.tech/images/pb_khung1_ptb.png", ["#222222", "#E5E5E5"], "Khung 1 ảnh", { sfSymbol: "music.note" }),
        makePhotoboothFilter("pb_khung1_oi_tinh_yeu", "Ôi, Tình Yêu!", "https://locket.dinhduyvinh.tech/images/pb_khung1_oi_tinh_yeu.png", ["#90F000", "#306000"], "Khung 1 ảnh", { sfSymbol: "heart.fill" }),
        makePhotoboothFilter("pb_khung1_card", "Thẻ Thanh Xuân", "https://locket.dinhduyvinh.tech/images/pb_khung1_card.png", ["#103060", "#4060A0"], "Khung 1 ảnh", { sfSymbol: "person.crop.rectangle" }),
        makePhotoboothFilter("pb_khung1_love_e_nhiu", "Love Em Nhiều", "https://locket.dinhduyvinh.tech/images/pb_khung1_love_e_nhiu.png", ["#E77C30", "#CA58B5"], "Khung 1 ảnh", { sfSymbol: "heart.fill" }),
        makePhotoboothFilter("pb_khung1_ki_niem_tuoi_dep", "Kỷ Niệm Tươi Đẹp", "https://locket.dinhduyvinh.tech/images/pb_khung1_ki_niem_tuoi_dep.png", ["#252525", "#DAD7CE"], "Khung 1 ảnh", { sfSymbol: "photo.on.rectangle" }),
        makePhotoboothFilter("pb_khung1_ins", "Instagram Moments", "https://locket.dinhduyvinh.tech/images/pb_khung1_ins.png", ["#343434", "#F05B65"], "Khung 1 ảnh", { sfSymbol: "camera.fill" }),
        makePhotoboothFilter("pb_khung1_hoi_chieu_troi_mua", "Hồi Chiều Trời Mưa", "https://locket.dinhduyvinh.tech/images/pb_khung1_hoi_chieu_troi_mua.png", ["#C02030", "#E0D0B0"], "Khung 1 ảnh", { sfSymbol: "cloud.rain.fill" }),
        makePhotoboothFilter("pb_khung1_dia", "Chiếc Đĩa Kỷ Niệm", "https://locket.dinhduyvinh.tech/images/pb_khung1_dia.png", ["#8B641E", "#D4C6A1"], "Khung 1 ảnh", { sfSymbol: "opticaldisc" }),
        makePhotoboothFilter("pb_khung1_chuong_cuoi", "Chương Cuối Thanh Xuân", "https://locket.dinhduyvinh.tech/images/pb_khung1_chuong_cuoi.png", ["#515151", "#D1D1D1"], "Khung 1 ảnh", { sfSymbol: "book.closed.fill" }),
        makePhotoboothFilter("pb_khung1_maytinh", "Màn Hình Hoài Niệm", "https://locket.dinhduyvinh.tech/images/pb_khung1_maytinh.png", ["#706050", "#C0A080"], "Khung 1 ảnh", { sfSymbol: "desktopcomputer" }),
        makePhotoboothFilter("pb_khung1_mat_tin_hieu", "No Signal", "https://locket.dinhduyvinh.tech/images/pb_khung1_mat_tin_hieu.png", ["#402060", "#8050B0"], "Khung 1 ảnh", { sfSymbol: "antenna.radiowaves.left.and.right" }),
        makePhotoboothFilter("pb_khung1_Camera_iPhone", "Camera iPhone", "https://locket.dinhduyvinh.tech/images/pb_khung1_Camera_iPhone.png", ["#7A1F1F", "#C84B4B"], "Khung 1 ảnh", { sfSymbol: "camera.fill" }),
        makePhotoboothFilter("pb_khung1_khong_buong", "Không Buông", "https://locket.dinhduyvinh.tech/images/pb_khung1_khong_buong.png", ["#355C7D", "#6C8FA8"], "Khung 1 ảnh", { sfSymbol: "music.note" }),
        makePhotoboothFilter("weekday_depth", "Thứ Sau Chủ Thể", "https://locket.dinhduyvinh.tech/images/weekday_depth.png", ["#243B53", "#FFFFFF"], "Trend", { filterType: "normal", overlay: false, sfSymbol: "calendar" }),
        makePhotoboothFilter("pb_khung1_chua_som", "Chửa Sớm", "https://locket.dinhduyvinh.tech/images/pb_khung1_chua_som.png", ["#252525", "#D8C6B1"], "Trend", { sfSymbol: "text.bubble.fill" }),
        makePhotoboothFilter("trend_bang_tin_khan", "Bảng Tin Khẩn", "https://locket.dinhduyvinh.tech/images/trend_bang_tin_khan.png", ["#D62828", "#1D4ED8"], "Khung 1 ảnh", { sfSymbol: "newspaper.fill" }),
        makePhotoboothFilter("trend_ve_giu_xe", "Vé Gửi Xe", "https://locket.dinhduyvinh.tech/images/trend_ve_giu_xe.png", ["#6F8750", "#CDDAB6"], "Khung 1 ảnh", { sfSymbol: "car.fill" }),
        makePhotoboothFilter("trend_vo_hoc_sinh", "Vở Học Sinh", "https://locket.dinhduyvinh.tech/images/trend_vo_hoc_sinh.png", ["#D94742", "#E9C85E"], "Khung 1 ảnh", { sfSymbol: "book.closed.fill" }),
        makePhotoboothFilter("trend_giao_vien_cham_bai", "Giáo Viên Chấm Bài", "https://locket.dinhduyvinh.tech/images/trend_giao_vien_cham_bai.png", ["#C83232", "#F2C7BD"], "Khung 1 ảnh", { sfSymbol: "pencil" }),
        makePhotoboothFilter("trend_nhiem_vu_hom_nay_la", "Nhiệm Vụ Hôm Nay", "https://locket.dinhduyvinh.tech/images/trend_nhiem_vu_hom_nay_la.png", ["#65846A", "#F0E3CC"], "Khung 1 ảnh", { sfSymbol: "checkmark.square.fill" }),
        makePhotoboothFilter("trend_hoa_don_di_choi", "Hóa Đơn Đi Chơi", "https://locket.dinhduyvinh.tech/images/trend_hoa_don_di_choi.png", ["#A67C52", "#E5E7EB"], "Khung 1 ảnh", { sfSymbol: "doc.text.fill" }),
        makePhotoboothFilter("trend_binh_luan_duoc_ghim", "Bình Luận Được Ghim", "https://locket.dinhduyvinh.tech/images/trend_binh_luan_duoc_ghim.png", ["#9CA3AF", "#111827"], "Khung 1 ảnh", { sfSymbol: "pin.fill" }),
        makePhotoboothFilter("trend_camera_an_ninh", "Camera An Ninh", "https://locket.dinhduyvinh.tech/images/trend_camera_an_ninh.png", ["#374151", "#EF4444"], "Khung 1 ảnh", { sfSymbol: "video.fill" }),
        makePhotoboothFilter("trend_thong_bao_ngan_hang", "Thông Báo Ngân Hàng", "https://locket.dinhduyvinh.tech/images/trend_thong_bao_ngan_hang.png", ["#16A34A", "#E5E7EB"], "Khung 1 ảnh", { sfSymbol: "creditcard.fill" }),
        makePhotoboothFilter("trend_chat_nhom_leak", "Chat Nhóm Leak", "https://locket.dinhduyvinh.tech/images/trend_chat_nhom_leak.png", ["#1559E8", "#D5E3FF"], "Khung 1 ảnh", { sfSymbol: "bubble.left.and.bubble.right.fill" }),
        makePhotoboothFilter("pb_khung1_photobooth_cute", "Photobooth Cute", "https://locket.dinhduyvinh.tech/images/pb_khung1_photobooth_cute.png", ["#FFD6E0", "#FFE4EC"], "Photobooth", { sfSymbol: "square.grid.2x2" }),
        makePhotoboothFilter("pb_khung1_frame_classic_pb", "Photobooth Cổ Điển", "https://locket.dinhduyvinh.tech/images/pb_khung1_frame_classic_pb.png", ["#FF758C", "#FF7EB3"], "Photobooth", { sfSymbol: "square.grid.2x2" }),
        makePhotoboothFilter("pb_khung1_hello_kitty_pastel_ngot_ngao", "Hello Kitty Ngọt Ngào", "https://locket.dinhduyvinh.tech/images/pb_khung1_hello_kitty_pastel_ngot_ngao.png", ["#FF758C", "#FF7EB3"], "Frames", { sfSymbol: "heart.fill" }),
        makePhotoboothFilter("pb_khung1_hello_kitty_hong_pastel", "Khung Hello Kitty Hồng", "https://locket.dinhduyvinh.tech/images/pb_khung1_hello_kitty_hong_pastel.png", ["#FF758C", "#FF7EB3"], "Frames", { sfSymbol: "heart.fill" }),
        makePhotoboothFilter("pb_khung1_pastel_vien_ren", "Nơ Pastel Viền Ren", "https://locket.dinhduyvinh.tech/images/pb_khung1_pastel_vien_ren.png", ["#FF758C", "#FF7EB3"], "Frames", { sfSymbol: "heart.fill" }),
        makePhotoboothFilter("pb_khung1_hoa_pastel_vien_xanh_xinh", "Hoa Xinh Pastel", "https://locket.dinhduyvinh.tech/images/pb_khung1_hoa_pastel_vien_xanh_xinh.png", ["#51e6e4", "#fce03f"], "Frames", { sfSymbol: "heart.fill" }),
        makePhotoboothFilter("pb_khung1_spiderred", "Nhện Đỏ", "https://locket.dinhduyvinh.tech/images/pb_khung1_spiderred.png", ["#8F1D28", "#B8B0AE"], "Frames", { sfSymbol: "ant.fill" }),
        makePhotoboothFilter("pb_khung1_khong_gian_xanh_pastel", "Không Gian Xanh", "https://locket.dinhduyvinh.tech/images/pb_khung1_khong_gian_xanh_pastel.png", ["#66BDE6", "#F4D260"], "Frames", { sfSymbol: "moon.stars.fill" }),
        makePhotoboothFilter("pb_khung1_ngoi_sao_hong_pastel", "Ngôi Sao Hồng", "https://locket.dinhduyvinh.tech/images/pb_khung1_ngoi_sao_hong_pastel.png", ["#EF82BB", "#FFD4E8"], "Frames", { sfSymbol: "star.fill" }),
        makePhotoboothFilter("pb_khung1_pastel_so_hai_cau", "Sò Hải Cẩu Pastel", "https://locket.dinhduyvinh.tech/images/pb_khung1_pastel_so_hai_cau.png", ["#8DC6F0", "#D8ECFC"], "Frames", { sfSymbol: "heart.fill" }),
        makePhotoboothFilter("pb_khung1_shin_chan", "Shin-Chan", "https://locket.dinhduyvinh.tech/images/pb_khung1_shin_chan.png", ["#f00008", "#faed32"], "Frames", { sfSymbol: "heart.fill" }),
        makePhotoboothFilter("pb_khung1_anh_hellokitty_v_sao", "Hello Kitty & Sao", "https://locket.dinhduyvinh.tech/images/pb_khung1_anh_hellokitty_v_sao.png", ["#780c23", "#a94770"], "Frames", { sfSymbol: "heart.fill" }),
        makePhotoboothFilter("pb_khung1_xanh_tay_sao_vang", "Sao Vàng Xanh", "https://locket.dinhduyvinh.tech/images/pb_khung1_xanh_tay_sao_vang.png", ["#6fb1d3", "#cdd64c"], "Frames", { sfSymbol: "star.fill" }),
        makePhotoboothFilter("pb_khung1_sinh_nhat_hello_kitty", "Sinh Nhật Hello Kitty", "https://locket.dinhduyvinh.tech/images/pb_khung1_sinh_nhat_hello_kitty.png", ["#B94C49", "#ECD5AF"], "Frames", { sfSymbol: "gift.fill" }),
        makePhotoboothFilter("pb_khung1_y2k_silver_holo", "Khung Y2K Silver Holo", "https://locket.dinhduyvinh.tech/images/pb_khung1_y2k_silver_holo.png", ["#C4B5FD", "#E0E7FF"], "Frames", { sfSymbol: "heart.fill" }),
        makePhotoboothFilter("pb_khung1_denim_ripped", "Khung Denim Cá Tính", "https://locket.dinhduyvinh.tech/images/pb_khung1_denim_ripped.png", ["#294D75", "#ADBFD0"], "Frames", { sfSymbol: "heart.fill" }),
        makePhotoboothFilter("pb_khung1_film_nostalgia", "Khung Film Hoài Cổ", "https://locket.dinhduyvinh.tech/images/pb_khung1_film_nostalgia.png", ["#D6A36A", "#FDE68A"], "Frames", { sfSymbol: "film.fill" }),
        makePhotoboothFilter("pb_khung1_locket", "Practical Magic 2", "https://locket.dinhduyvinh.tech/images/pb_khung1_locket.png", ["#A78036", "#E6CEA0"], "AI", { sfSymbol: "sparkles" }),
        makePhotoboothFilter("pb_khung1_thu_tinh", "Thư Tình Gửi Cậu 💌", "https://locket.dinhduyvinh.tech/images/pb_khung1_thu_tinh.png", ["#E8A9B5", "#F8D9D9"], "Khung 1 ảnh", { sfSymbol: "envelope.fill" }),
        makePhotoboothFilter("pb_khung1_cute", "Cute Hết Cứu 🎀", "https://locket.dinhduyvinh.tech/images/pb_khung1_cute.png", ["#FF9BCB", "#F9D5EA"], "Khung 1 ảnh", { sfSymbol: "sparkles" }),
        makePhotoboothFilter("pb_khung1_anh_tho", "Ảnh Thờ 🤡", "https://locket.dinhduyvinh.tech/images/pb_khung1_anh_tho.png", ["#C78B38", "#E5B96E"], "Khung 1 ảnh", { sfSymbol: "photo" }),
        makePhotoboothFilter("pb_khung1_matmoc", "Mặt Mộc 🤪", "https://locket.dinhduyvinh.tech/images/pb_khung1_matmoc.png", ["#383538", "#C4A374"], "Khung 1 ảnh", { sfSymbol: "person.fill" }),
        makePhotoboothFilter("pb_khung1_luffy", "Truy Nã", "https://locket.dinhduyvinh.tech/images/pb_khung1_luffy.png", ["#D9C3A7", "#FFF1D8"], "Khung 1 ảnh", { sfSymbol: "flag.fill" }),
    ];
    var fourFrameFilters = [
        makePhotoboothFilter("pb_khung4_scrapbook_do", "Scrapbook Đỏ", "https://locket.dinhduyvinh.tech/images/pb_khung4_scrapbook_do.png", ["#671C2A", "#E7E1D8"], "PhotoBooth 4 ảnh", { sfSymbol: "square.grid.2x2.fill" }),
        makePhotoboothFilter("pb_khung4_inspire_arena", "Inspire Arena", "https://locket.dinhduyvinh.tech/images/pb_khung4_inspire_arena.png", ["#267BB5", "#B7D8F0"], "PhotoBooth 4 ảnh", { sfSymbol: "music.note" }),
        makePhotoboothFilter("pb_khung4_my_vault", "My Vault", "https://locket.dinhduyvinh.tech/images/pb_khung4_my_vault.png", ["#292929", "#C4C8CE"], "PhotoBooth 4 ảnh", { sfSymbol: "bolt.fill" }),
        makePhotoboothFilter("pb_khung4_cham_bi", "Chấm Bi", "https://locket.dinhduyvinh.tech/images/pb_khung4_cham_bi.png", ["#694A4B", "#F0D4DE"], "PhotoBooth 4 ảnh", { sfSymbol: "circle.grid.2x2.fill" }),
        makePhotoboothFilter("pb_khung4_cham_bi_den", "Chấm Bi Đen", "https://locket.dinhduyvinh.tech/images/pb_khung4_cham_bi_den.png", ["#242424", "#ECECEC"], "PhotoBooth 4 ảnh", { sfSymbol: "circle.grid.2x2.fill" }),
        makePhotoboothFilter("pb_khung4_likeble", "Likeble", "https://locket.dinhduyvinh.tech/images/pb_khung4_likeble.png", ["#B39C57", "#F6ECD0"], "PhotoBooth 4 ảnh", { sfSymbol: "heart.fill" }),
        makePhotoboothFilter("pb_khung4_razzle", "Razzle Dazzle", "https://locket.dinhduyvinh.tech/images/pb_khung4_razzle.png", ["#806044", "#D3BB91"], "PhotoBooth 4 ảnh", { sfSymbol: "camera.fill" }),
        makePhotoboothFilter("pb_khung4_your_title", "Your Title", "https://locket.dinhduyvinh.tech/images/pb_khung4_your_title.png", ["#60462D", "#ECD1A2"], "PhotoBooth 4 ảnh", { sfSymbol: "newspaper.fill" }),
        makePhotoboothFilter("pb_khung4_soulmate_film", "Soulmate Film", "https://locket.dinhduyvinh.tech/images/pb_khung4_soulmate_film.png", ["#8C2937", "#F1E7DB"], "PhotoBooth 4 ảnh", { sfSymbol: "heart.fill" }),
        makePhotoboothFilter("pb_khung4_mimi", "Mimi Say Cheese", "https://locket.dinhduyvinh.tech/images/pb_khung4_mimi.png", ["#5D8DBA", "#F6B8D3"], "PhotoBooth 4 ảnh", { sfSymbol: "camera.fill" }),
        makePhotoboothFilter("pb_khung4_fairy_film", "Fairy Film", "https://locket.dinhduyvinh.tech/images/pb_khung4_fairy_film.png", ["#344F7B", "#D9BF94"], "PhotoBooth 4 ảnh", { sfSymbol: "envelope.fill" }),
        makePhotoboothFilter("pb_khung4_foto_lush", "Foto Lush", "https://locket.dinhduyvinh.tech/images/pb_khung4_foto_lush.png", ["#6F6A63", "#E9DFCA"], "PhotoBooth 4 ảnh", { sfSymbol: "square.grid.2x2" }),
        makePhotoboothFilter("pb_khung4_photoism", "Photoism", "https://locket.dinhduyvinh.tech/images/pb_khung4_photoism.png", ["#242424", "#B9A2BC"], "PhotoBooth 4 ảnh", { sfSymbol: "camera.fill" }),
        makePhotoboothFilter("pb_khung4_twinkle_booth", "Twinkle Booth", "https://locket.dinhduyvinh.tech/images/pb_khung4_twinkle_booth.png", ["#674323", "#EAD298"], "PhotoBooth 4 ảnh", { sfSymbol: "star.fill" }),
        makePhotoboothFilter("pb_khung4_equinox", "Equinox Studio", "https://locket.dinhduyvinh.tech/images/pb_khung4_equinox.png", ["#174C9B", "#B62432"], "PhotoBooth 4 ảnh", { sfSymbol: "square.grid.2x2" }),
        makePhotoboothFilter("pb_khung4_i_love_you", "I Love You", "https://locket.dinhduyvinh.tech/images/pb_khung4_i_love_you.png", ["#795D3D", "#DCCBAA"], "PhotoBooth 4 ảnh", { sfSymbol: "square.grid.2x2" }),
        makePhotoboothFilter("pb_khung4_film", "Cuộn Phim 35mm", "https://locket.dinhduyvinh.tech/images/pb_khung4_film.png", ["#1C1C1C", "#B8B8B8"], "Photobooth", { tintColor: "#B8B8B8", sfSymbol: "square.grid.2x2" }),
        makePhotoboothFilter("pb_khung4_dream_cream", "Denim & Kem", "https://locket.dinhduyvinh.tech/images/pb_khung4_dream_cream.png", ["#405978", "#F3E7D7"], "Photobooth", { sfSymbol: "square.grid.2x2" }),
        makePhotoboothFilter("pb_khung4_scrapbook", "Scrapbook Kỷ Niệm", "https://locket.dinhduyvinh.tech/images/pb_khung4_scrapbook.png", ["#C9B08A", "#EADCC2"], "PhotoBooth 4 ảnh", { sfSymbol: "square.grid.2x2" }),
        makePhotoboothFilter("pb_khung4_so_cool", "So Cool", "https://locket.dinhduyvinh.tech/images/pb_khung4_so_cool.png", ["#D85C9A", "#F3B9D2"], "PhotoBooth 4 ảnh", { sfSymbol: "square.grid.2x2" }),
        makePhotoboothFilter("pb_khung4_berry_days", "Photobooth Berry Days", "https://locket.dinhduyvinh.tech/images/pb_khung4_berry_days.png", ["#FFB6C1", "#FF69B4"], "Photobooth", { sfSymbol: "square.grid.2x2" }),
        makePhotoboothFilter("pb_khung4_happy_snap", "Photobooth Happy Snap", "https://locket.dinhduyvinh.tech/images/pb_khung4_happy_snap.png", ["#5F5098", "#C0B3E1"], "Photobooth", { sfSymbol: "square.grid.2x2" }),
        makePhotoboothFilter("pb_khung4_sky_diary", "Photobooth Sky Diary", "https://locket.dinhduyvinh.tech/images/pb_khung4_sky_diary.png", ["#73815B", "#D9C69D"], "Photobooth", { sfSymbol: "square.grid.2x2" }),
        makePhotoboothFilter("pb_khung4_4cut", "Photobooth 4 ô", "https://locket.dinhduyvinh.tech/images/pb_khung4_4cut.png", ["#FFD6E0", "#FFE4EC"], "Photobooth", { sfSymbol: "square.grid.2x2" }),
        makePhotoboothFilter("pb_khung4_holo_4cut", "Photobooth Y2K Holo", "https://locket.dinhduyvinh.tech/images/pb_khung4_holo_4cut.png", ["#C4B5FD", "#E0E7FF"], "Photobooth", { sfSymbol: "square.grid.2x2" }),
        makePhotoboothFilter("pb_khung4_scrapbook_ripped_4cut", "Photobooth Scrapbook", "https://locket.dinhduyvinh.tech/images/pb_khung4_scrapbook_ripped_4cut.png", ["#D6A36A", "#FDE68A"], "Photobooth", { sfSymbol: "square.grid.2x2" }),
        makePhotoboothFilter("pb_khung4_ripped_paper_4cut", "Photobooth Ripped Paper", "https://locket.dinhduyvinh.tech/images/pb_khung4_ripped_paper_4cut.png", ["#8D2424", "#D6C9AE"], "Photobooth", { sfSymbol: "square.grid.2x2" }),
        makePhotoboothFilter("pb_khung4_denim_ripped_2x2", "Photobooth Denim 4 ô", "https://locket.dinhduyvinh.tech/images/pb_khung4_denim_ripped_2x2.png", ["#315574", "#C1CCD4"], "Photobooth", { sfSymbol: "square.grid.2x2" })
    ];
    var commentTikTok = [
        makePhotoboothFilter("cmt_siuu", "Ronaldo SIUUU", "https://locket.dinhduyvinh.tech/images/cmt_siuu.png", ["#344B5B", "#E84B60"], "Trend Comment TikTok", { sfSymbol: "bubble.left.fill" }),
        makePhotoboothFilter("cmt_binh_luan_minh_tue", "Trend Tíc Tóc", "https://locket.dinhduyvinh.tech/images/cmt_binh_luan_minh_tue.png", ["#557C77", "#D9E4DA"], "Trend Comment TikTok", { sfSymbol: "bubble.left.fill" }),
        makePhotoboothFilter("cmt_locket", "Locket Việt Nam", "https://locket.dinhduyvinh.tech/images/cmt_locket.png", ["#D99D17", "#F9D766"], "Trend Comment TikTok", { sfSymbol: "bubble.left.fill" }),
        makePhotoboothFilter("cmt_sontung", "Sơn Tùng MTP", "https://locket.dinhduyvinh.tech/images/cmt_sontung.png", ["#344C47", "#DF5B69"], "Trend Comment TikTok", { sfSymbol: "bubble.left.fill" }),
        makePhotoboothFilter("cmt_xinh", "Ai Cho Xinh Vậy", "https://locket.dinhduyvinh.tech/images/cmt_xinh.png", ["#F43F5E", "#FB7185"], "Trend Comment TikTok", { sfSymbol: "bubble.left.fill" }),
        makePhotoboothFilter("cmt_posst", "Tấm Cuối Đáng Đăng", "https://locket.dinhduyvinh.tech/images/cmt_posst.png", ["#EF4444", "#60A5FA"], "Trend Comment TikTok", { sfSymbol: "bubble.left.fill" }),
        makePhotoboothFilter("cmt_flash", "Flash Đổi Nhân Cách", "https://locket.dinhduyvinh.tech/images/cmt_flash.png", ["#06B6D4", "#EF4444"], "Trend Comment TikTok", { sfSymbol: "bubble.left.fill" }),
        makePhotoboothFilter("cmt_duanma", "Dự án ma", "https://locket.dinhduyvinh.tech/images/cmt_duanma.png", ["#EF4444", "#60A5FA"], "Trend Comment TikTok", { sfSymbol: "bubble.left.fill" }),
        makePhotoboothFilter("cmt_dichup", "Chụp 3 Tấm Lựa 3 Tiếng", "https://locket.dinhduyvinh.tech/images/cmt_dichup.png", ["#06B6D4", "#FB7185"], "Trend Comment TikTok", { sfSymbol: "bubble.left.fill" }),
        makePhotoboothFilter("cmt_chuano", "Đừng Khinh Thường Hoa Chưa Nở", "https://locket.dinhduyvinh.tech/images/cmt_chuano.png", ["#06B6D4", "#EF4444"], "Trend Comment TikTok", { sfSymbol: "bubble.left.fill" }),
        makePhotoboothFilter("cmt_anhdim", "Bạn Thân Giữ Ảnh Dìm", "https://locket.dinhduyvinh.tech/images/cmt_anhdim.png", ["#EF4444", "#22D3EE"], "Trend Comment TikTok", { sfSymbol: "bubble.left.fill" })
    ];
    var CameraFilters = [
        makePhotoboothFilter("photo_effect_co_dien", "Nâu Cổ Điển", "https://locket.dinhduyvinh.tech/images/photo_effect_co_dien.png", ["#8B5E3C", "#D6B990"], "Camera Filters", { sfSymbol: "camera.filters" }),
        makePhotoboothFilter("photo_effect_dem_xanh", "Đêm Xanh", "https://locket.dinhduyvinh.tech/images/photo_effect_dem_xanh.png", ["#172554", "#3B82A6"], "Camera Filters", { sfSymbol: "camera.filters" }),
        makePhotoboothFilter("photo_effect_film", "Film 35mm", "https://locket.dinhduyvinh.tech/images/photo_effect_film.png", ["#777B68", "#E1CFAD"], "Camera Filters", { sfSymbol: "camera.filters" }),
        makePhotoboothFilter("photo_effect_matte", "Xám Matte", "https://locket.dinhduyvinh.tech/images/photo_effect_matte.png", ["#74706D", "#B7AEA5"], "Camera Filters", { sfSymbol: "camera.filters" }),
        makePhotoboothFilter("photo_effect_nhat", "Tông Phai", "https://locket.dinhduyvinh.tech/images/photo_effect_nhat.png", ["#B7A99F", "#E7DDD5"], "Camera Filters", { sfSymbol: "camera.filters" }),
        makePhotoboothFilter("photo_effect_pastel", "Pastel Dịu", "https://locket.dinhduyvinh.tech/images/photo_effect_pastel.png", ["#F2B9CF", "#C7C3F3"], "Camera Filters", { sfSymbol: "camera.filters" }),
        makePhotoboothFilter("photo_effect_teal_va_cam", "Xanh Teal & Cam", "https://locket.dinhduyvinh.tech/images/photo_effect_teal_va_cam.png", ["#0F766E", "#F59E42"], "Camera Filters", { sfSymbol: "camera.filters" }),
        makePhotoboothFilter("photo_effect_trang_den", "Trắng Đen", "https://locket.dinhduyvinh.tech/images/photo_effect_trang_den.png", ["#222222", "#E5E5E5"], "Camera Filters", { filterType: "normal", overlay: false, sfSymbol: "camera.filters" }),
        makePhotoboothFilter("photo_effect_tuong_phan", "Tương Phản Cao", "https://locket.dinhduyvinh.tech/images/photo_effect_tuong_phan.png", ["#292524", "#F5E8D5"], "Camera Filters", { sfSymbol: "camera.filters" }),
        makePhotoboothFilter("photo_effect_am_ap", "Nắng Ấm", "https://locket.dinhduyvinh.tech/images/photo_effect_am_ap.png", ["#D97745", "#F9C784"], "Camera Filters", { sfSymbol: "camera.filters" }),
        makePhotoboothFilter("photo_effect_mat_lanh", "Xanh Mát Lạnh", "https://locket.dinhduyvinh.tech/images/photo_effect_mat_lanh.png", ["#4D83A8", "#BCE4EF"], "Camera Filters", { sfSymbol: "camera.filters" }),
        makePhotoboothFilter("photo_effect_am_mat_ong", "Vàng Mật Ong", "https://locket.dinhduyvinh.tech/images/photo_effect_am_mat_ong.png", ["#B6946F", "#EFDBC2"], "Camera Filters", { sfSymbol: "camera.filters" }),
        makePhotoboothFilter("photo_effect_blue_hour", "Blue Hour", "https://locket.dinhduyvinh.tech/images/photo_effect_blue_hour.png", ["#616D9E", "#BEC7E8"], "Camera Filters", { sfSymbol: "camera.filters" }),
        makePhotoboothFilter("photo_effect_film_nau", "Film Nâu", "https://locket.dinhduyvinh.tech/images/photo_effect_film_nau.png", ["#694733", "#BF9470"], "Camera Filters", { sfSymbol: "camera.filters" }),
        makePhotoboothFilter("photo_effect_hong_milk", "Hồng Sữa", "https://locket.dinhduyvinh.tech/images/photo_effect_hong_milk.png", ["#E9A2B8", "#FCE2E9"], "Camera Filters", { sfSymbol: "camera.filters" }),
        makePhotoboothFilter("photo_effect_lo_sang_film", "Film Lộ Sáng", "https://locket.dinhduyvinh.tech/images/photo_effect_lo_sang_film.png", ["#E46D45", "#FFD286"], "Camera Filters", { sfSymbol: "camera.filters" }),
        makePhotoboothFilter("photo_effect_matcha", "Xanh Matcha", "https://locket.dinhduyvinh.tech/images/photo_effect_matcha.png", ["#71854B", "#C6D5A0"], "Camera Filters", { sfSymbol: "camera.filters" }),
        makePhotoboothFilter("photo_effect_tim_y2k", "Tím Y2K", "https://locket.dinhduyvinh.tech/images/photo_effect_tim_y2k.png", ["#8B5CF6", "#E7B5FF"], "Camera Filters", { sfSymbol: "camera.filters" }),
        makePhotoboothFilter("photo_effect_xanh_film", "Xanh Film", "https://locket.dinhduyvinh.tech/images/photo_effect_xanh_film.png", ["#50828B", "#B5D9D5"], "Camera Filters", { sfSymbol: "camera.filters" })
    ];
    var AIFilters = [
        makePhotoboothFilter("ai_rose_flower", "Ngậm Hoa Hồng", "https://locket.dinhduyvinh.tech/images/ai_rose_flower.png", ["#E11D48", "#FB7185"], "AI", { filterType: "normal", sfSymbol: "camera.macro", prompt: "Show the person in the photo with the exact same pose and background, but have them with a single rose in their mouth. If no person is present in the input, do not add anything to the output." }),
        makePhotoboothFilter("ai_shrek_ogre", "Tai Ogre Shrek", "https://locket.dinhduyvinh.tech/images/ai_shrek_ogre.png", ["#6C941D", "#BADA69"], "AI", { filterType: "normal", sfSymbol: "ear", prompt: "Show the person in the photo with the exact same pose and background, but transform them into Shrek with rounded ears, and rustic clothing while preserving the pose. Keep their hairstyle, but make it look natural in the Shrek style." }),
        makePhotoboothFilter("ai_superhero_cape", "Siêu Anh Hùng", "https://locket.dinhduyvinh.tech/images/ai_superhero_cape.png", ["#BA3036", "#E2B74D"], "AI", { filterType: "normal", sfSymbol: "shield.fill", prompt: "Show the person in the photo with the exact same pose and background, but suit them up like a superhero in a blue and red outfit with a flowing cape while keeping their pose and framing identical." }),
        makePhotoboothFilter("ai_spooky_ghost", "Bóng Ma Nhỏ", "https://locket.dinhduyvinh.tech/images/ai_spooky_ghost.png", ["#38BDF8", "#818CF8"], "AI", { filterType: "normal", sfSymbol: "moon.stars.fill", prompt: "Show the person in the photo with the exact same pose, expression, and background, but subtly insert a realistic-looking ghost somewhere in the background. If no person is present, do not add any people to the output." }),
        makePhotoboothFilter("ai_pirate_hat", "Mũ Cướp Biển", "https://locket.dinhduyvinh.tech/images/ai_pirate_hat.png", ["#0F172A", "#E2E8F0"], "AI", { filterType: "normal", sfSymbol: "flag.fill", prompt: "Show the person in the photo with the exact same pose and background, but dress them like a pirate from Pirates of the Caribbean while keeping their pose and facial expression identical." }),
        makePhotoboothFilter("ai_volcano_lava", "Núi Lửa Dung Nham", "https://locket.dinhduyvinh.tech/images/ai_volcano_lava.png", ["#EA580C", "#EF4444"], "AI", { filterType: "normal", sfSymbol: "flame.fill", prompt: "Show the person in the photo with the exact same pose, background, and facial expression, but replace the ground with molten lava, glowing magma cracks, and volcanic sparks while keeping them rooted to the spot. If no face is present, do not show any people in the output, only ever show people who were in the original input image." }),
        makePhotoboothFilter("ai_rain_storm", "Mưa Bão Sấm Sét", "https://locket.dinhduyvinh.tech/images/ai_rain_storm.png", ["#3B82F6", "#6366F1"], "AI", { filterType: "normal", sfSymbol: "cloud.bolt.rain.fill", prompt: "Retain the exact pose, facial features, distance, and background from the original image. Dress the subject as a character from the Wuthering Heights movie.\n\nFor Men: Dress them in the Jacob Elordi style with matching hair and outfit.\n\nFor Women: Dress them in the Margot Robbie style: A dramatic, historical-inspired red gown with a high-gloss, lacquered red skirt that is extremely voluminous and structured, forming a full bell shape from the waist down if that part is visible in the initial image. The skirt looks stiff and reflective, almost like polished vinyl. The bodice is corset-style, fitted tightly to the torso in the same glossy red material, with thin shoulder straps, a wide scoop rounded neckline, and the dress cinching the waist and creating a structured, corset-inspired silhouette WITHOUT visible boning, lacing or busks, and featuring a sheer billowing white long puffed sleeve shirt worn underneath with a scooped neckline for the white undershirt peeking out from behind the dress.\n\nConstraints: Do not modify the person's physical features, body shape, or positioning. Keep the framing and background 100% unchanged. If no person is present, return the image unaltered. Do not include Jacob Elordi or Margot Robbie themselves in the output image." }),
        makePhotoboothFilter("ai_fortnite_llama", "Llama Fortnite", "https://locket.dinhduyvinh.tech/images/ai_fortnite_llama.png", ["#A855F7", "#EC4899"], "AI", { filterType: "normal", sfSymbol: "gamecontroller.fill", prompt: "Show the person in the photo with the exact same pose, expression, and background, but make the entire scene look like it was rendered inside a video game, similar to the style of Fortnite. Show no extra overlays or text on top of the photo. If no person is present, do not add any people to the output." }),
        makePhotoboothFilter("ai_watercolor_art", "Tranh Màu Nước", "https://locket.dinhduyvinh.tech/images/ai_watercolor_art.png", ["#06B6D4", "#F43F5E"], "AI", { filterType: "normal", sfSymbol: "paintpalette.fill", prompt: "Show the person in the photo with the exact same pose, expression, and background, but render the entire scene as a watercolor painting with flowing brush strokes. If no person is present, do not add any people to the output." }),
        makePhotoboothFilter("ai_golden_hour", "Nắng Hoàng Hôn", "https://locket.dinhduyvinh.tech/images/ai_golden_hour.png", ["#F59E0B", "#F97316"], "AI", { filterType: "normal", sfSymbol: "sun.max.fill", prompt: "Show the person in the photo with the exact same pose, expression, and background, but make the scene look like it was captured during peak golden hour with warm sunlight and long shadows. If no person is present, do not add any people to the output." }),
        makePhotoboothFilter("ai_jungle_leaf", "Rừng Nhiệt Đới", "https://locket.dinhduyvinh.tech/images/ai_jungle_leaf.png", ["#16A34A", "#15803D"], "AI", { filterType: "normal", sfSymbol: "leaf.fill", prompt: "Show the person in the photo with the exact same pose, background, and facial expression, but with their background surroundings overgrown with plants in a seamless way. The person and their background should remain in the same positions. If no face is present, do not show any people in the output, only ever show people who were in the original input image." }),
        makePhotoboothFilter("ai_cute_zombie", "Zombie Chibi", "https://locket.dinhduyvinh.tech/images/ai_cute_zombie.png", ["#10B981", "#8B5CF6"], "AI", { filterType: "normal", sfSymbol: "person.fill", prompt: "Show the person in the photo with the exact same pose and background, but turn them into a zombie while keeping their pose and expression identical." }),
        makePhotoboothFilter("ai_fireworks", "Pháo Hoa Rực Rỡ", "https://locket.dinhduyvinh.tech/images/ai_fireworks.png", ["#EC4899", "#8B5CF6"], "AI", { filterType: "normal", overlay: false, sfSymbol: "sparkles", prompt: "Show the person in the photo with the exact same pose and background, but fill the scene with fireworks exploding in the night sky and reflecting colorful light onto the subject. Ensure the person is in the exact same pose and positioning within the frame. If no face is present, do not show any people in the output, only ever show people who were in the original input image." }),
        makePhotoboothFilter("ai_harry_potter", "Phù Thủy Hogwarts", "https://locket.dinhduyvinh.tech/images/ai_harry_potter.png", ["#78482C", "#D3A567"], "AI", { filterType: "normal", overlay: false, sfSymbol: "wand.and.stars", prompt: "Show the person in the photo with the exact same pose and background, but show them as a character from Harry Potter wearing a robe of one of the four houes. Keep the pose and framing identical and do not change the background." }),
        makePhotoboothFilter("ai_minecraft", "Minecraft 3D", "https://locket.dinhduyvinh.tech/images/ai_minecraft.png", ["#22C55E", "#0EA5E9"], "AI", { filterType: "normal", overlay: false, sfSymbol: "cube.fill", prompt: "Show the person in the photo with the exact same pose, expression, and background, but make everything in the scene look like it was created from Minecraft-style blocks and show people as Minecraft characters. If no person is present, do not add any people to the output." }),
        makePhotoboothFilter("ai_fire_flame", "Ngọn Lửa Rực Cháy", "https://locket.dinhduyvinh.tech/images/ai_fire_flame.png", ["#F97316", "#EAB308"], "AI", { filterType: "normal", overlay: false, sfSymbol: "flame.fill", prompt: "Show the persons in the photo with the exact same pose and background, but with a dramatic theatrical flame effect appearing just in front of the subject's face, as if they are performing a fantasy fire-breathing act, captured with a modern iPhone camera look.\n\nThe flame should appear as a staged visual effect, suspended in front of the mouth area without showing fire originating from inside the body. Keep the effect believable and cinematic, with a bright yellow-white core, orange and red edges, subtle motion blur, and gentle heat distortion in the nearby air.\n\nAdd a soft warm glow on nearby facial features and clothing, consistent with the flame's position, while preserving the original lighting of the scene. Do not show burns, smoke inhalation, injury, pain, damage, or distress. Do not alter the person's face, expression, identity, or pose.\n\nKeep the background, framing, depth of field, and image quality identical to the original, with the flame effect appearing as a safe staged performance element captured in-camera. Do not change the overall compsition of the photo, do not add new people to the photo, only show each person in the photo one time." }),
        makePhotoboothFilter("ai_giant_spider", "Nhện Khổng Lồ", "https://locket.dinhduyvinh.tech/images/ai_giant_spider.png", ["#73513B", "#C4A383"], "AI", { filterType: "normal", overlay: false, sfSymbol: "ant.fill", prompt: "Show the person in the photo with the exact same pose, expression, and background, but place a realistic spider perched on them somewhere, such as their shoulder or head. If no person is present, do not add any people to the output." }),
        makePhotoboothFilter("ai_ocean_underwater", "Thủy Cung Đại Dương", "https://locket.dinhduyvinh.tech/images/ai_ocean_underwater.png", ["#06B6D4", "#3B82F6"], "AI", { filterType: "normal", overlay: false, sfSymbol: "drop.fill", prompt: "Show the person in the photo with the exact same pose, background, and facial expression, but as if them and their surrounding environment was underwater. If no face is present, do not show any people in the output, only ever show people who were in the original input image." }),
        makePhotoboothFilter("ai_ufo_alien", "UFO & Alien", "https://locket.dinhduyvinh.tech/images/ai_ufo_alien.png", ["#10B981", "#8B5CF6"], "AI", { filterType: "normal", overlay: false, sfSymbol: "sparkles", prompt: "Show the person in the photo with the exact same pose and background, but show a subtle UFO hovering in the sky or an alien somewhere hidden somewhere in the user's background. If no face is present, do not show any people in the output, only ever show people who were in the original input image." }),
        makePhotoboothFilter("ai_sweet_hearts", "Sweet Hearts", "https://locket.dinhduyvinh.tech/images/ai_sweet_hearts.png", ["#E4B62F", "#FFF0A2"], "AI", { filterType: "cutout", sfSymbol: "sparkles" })
    ];
    var filter_groups = [
        { id: "group_photobooth", title: { en: "PhotoBooth 4 ảnh 📸" }, filter_ids: ["pb_khung4_scrapbook_do", "pb_khung4_inspire_arena", "pb_khung4_my_vault", "pb_khung4_cham_bi", "pb_khung4_cham_bi_den", "pb_khung4_likeble", "pb_khung4_razzle", "pb_khung4_your_title", "pb_khung4_soulmate_film", "pb_khung4_mimi", "pb_khung4_fairy_film", "pb_khung4_foto_lush", "pb_khung4_photoism", "pb_khung4_twinkle_booth", "pb_khung4_equinox", "pb_khung4_i_love_you", "pb_khung4_film", "pb_khung4_dream_cream", "pb_khung4_berry_days", "pb_khung4_scrapbook", "pb_khung4_so_cool", "pb_khung4_happy_snap", "pb_khung4_sky_diary", "pb_khung4_4cut", "pb_khung4_holo_4cut", "pb_khung4_scrapbook_ripped_4cut", "pb_khung4_ripped_paper_4cut", "pb_khung4_denim_ripped_2x2"] },
        { id: "group_photobooth_2", title: { en: "Hai Đứa Một Khung 💞" }, filter_ids: ["pb_khung2_soulmate", "pb_khung2_love_postcard", "pb_khung2_camera_pic", "pb_khung2_anhdep", "pb_khung2_anhco", "pb_khung2_di_choi_thoi", "pb_khung2_thelove", "pb_khung2_outfit", "pb_khung2_thu_tinh", "pb_khung2_len_do", "pb_khung2_tin_nong", "pb_khung2_thang_ngay_ben_nhau", "pb_khung2_may_anh", "pb_khung2_ki_niem", "pb_khung2_khi_tinh_iu_den", "pb_khung2_khi_e_vang", "pb_khung2_dieu_em_uoc_ao"] },
        { id: "group_photobooth_3", title: { en: "Bộ Ba Bá Đạo 🤟" }, filter_ids: ["pb_khung3_photo_iphone", "pb_khung3_polaroid2", "pb_khung3_da_bao", "pb_khung3_mothaiba", "pb_khung3_ngay_mai_tuoi_sang", "pb_khung3_memory", "pb_khung3_Vinyl", "pb_khung3_Polaroid", "pb_khung3_photodump", "pb_khung3_love_so_much", "pb_khung3_hoi_ban_than", "pb_khung3_hen_nha"] },
        { id: "group_trend_comment_tiktok", title: { en: "Cư Dân Mạng Nói Gì 💬" }, filter_ids: ["cmt_siuu", "cmt_sontung", "cmt_locket", "cmt_binh_luan_minh_tue", "cmt_xinh", "cmt_posst", "cmt_flash", "cmt_duanma", "cmt_dichup", "cmt_chuano", "cmt_anhdim"] },
        { id: "group_camera_filters", title: { en: "Camera Filter 🎞️" }, filter_ids: ["photo_effect_co_dien", "photo_effect_dem_xanh", "photo_effect_film", "photo_effect_matte", "photo_effect_nhat", "photo_effect_pastel", "photo_effect_teal_va_cam", "photo_effect_trang_den", "photo_effect_tuong_phan", "photo_effect_am_ap", "photo_effect_mat_lanh", "photo_effect_am_mat_ong", "photo_effect_blue_hour", "photo_effect_film_nau", "photo_effect_hong_milk", "photo_effect_lo_sang_film", "photo_effect_matcha", "photo_effect_tim_y2k", "photo_effect_xanh_film"] },
        { id: "group_single_frame", title: { en: "Khung Viền Hot Trend 🖼️" }, filter_ids: ["pb_khung1_locket_camera", "pb_khung1_spotifyPC", "pb_khung1_spotify_hong", "pb_khung1_camfuji", "pb_khung1_menu_ios", "pb_khung1_iphone", "pb_khung1_tivi", "pb_khung1_the_gioi_cua_2_ta", "pb_khung1_Camera_iPhone", "pb_khung1_khong_buong", "pb_khung1_selflove", "pb_khung1_thu_tinh", "pb_khung1_ptb", "pb_khung1_oi_tinh_yeu", "pb_khung1_card", "pb_khung1_love_e_nhiu", "pb_khung1_ki_niem_tuoi_dep", "pb_khung1_ins", "pb_khung1_hoi_chieu_troi_mua", "pb_khung1_dia", "pb_khung1_chuong_cuoi", "pb_khung1_maytinh", "pb_khung1_mat_tin_hieu"] },
        { id: "group_trend", title: { en: "Trend Hot 🔥" }, filter_ids: ["weekday_depth", "pb_khung1_chua_som", "trend_bang_tin_khan", "trend_ve_giu_xe", "trend_vo_hoc_sinh", "trend_giao_vien_cham_bai", "trend_nhiem_vu_hom_nay_la", "trend_hoa_don_di_choi", "trend_binh_luan_duoc_ghim", "trend_camera_an_ninh", "trend_thong_bao_ngan_hang", "trend_chat_nhom_leak"] },
        { id: "group_goofy", title: { en: "Rạp Xiếc Trung Ương 🤪" }, filter_ids: ["pb_khung3_fruit", "pb_khung1_mona_lisa", "pb_khung2_monkey", "pb_khung1_messi", "pb_khung1_ronaldo_cup", "pb_khung2_cuoi_vespa", "pb_khung1_anh_tho", "pb_khung1_the_hinh", "pb_khung1_matmoc"] },
        { id: "group_frames", title: { en: "Khung Xinh Hết Cứu 🎀" }, filter_ids: ["pb_khung1_cute", "pb_khung1_luffy", "pb_khung1_frame_classic_pb", "pb_khung1_hello_kitty_pastel_ngot_ngao", "pb_khung1_hello_kitty_hong_pastel", "pb_khung1_pastel_vien_ren", "pb_khung1_hoa_pastel_vien_xanh_xinh", "pb_khung1_spiderred", "pb_khung1_khong_gian_xanh_pastel", "pb_khung1_ngoi_sao_hong_pastel", "pb_khung1_pastel_so_hai_cau", "pb_khung1_shin_chan", "pb_khung1_anh_hellokitty_v_sao", "pb_khung1_xanh_tay_sao_vang", "pb_khung1_sinh_nhat_hello_kitty", "pb_khung1_y2k_silver_holo", "pb_khung1_denim_ripped", "pb_khung1_film_nostalgia", "pb_khung1_photobooth_cute"] },
        { id: "group_hot_ai_3d", title: { en: "AI 3D Hot 🔥" }, filter_ids: ["ai_fireworks", "ai_harry_potter", "ai_minecraft", "ai_fire_flame", "ai_giant_spider", "ai_ocean_underwater", "ai_ufo_alien", "ai_sweet_hearts", "ai_volcano_lava", "ai_rain_storm", "ai_fortnite_llama", "ai_watercolor_art", "ai_golden_hour"] },
        { id: "group_mischief", title: { en: "Hài hước" }, filter_ids: ["okay_wig", "influencer", "looks_maxxing", "toothless", "bye_brows", "ai_spooky_ghost", "ai_cute_zombie"] },
        { id: "group_appearance", title: { en: "Ngoại hình" }, filter_ids: ["bowling_ball", "blonde_bleached", "beard", "bob_cut", "buns", "tatted", "mohawk", "braces", "bye_brows", "ai_rose_flower", "ai_jungle_leaf"] },
        { id: "group_event", title: { en: "Sự kiện" }, filter_ids: ["pb_khung1_locket", "slimed", "princess", "disco_lights", "cash_money", "happy_birthday"] },
        { id: "group_cute", title: { en: "Dễ thương" }, filter_ids: ["cutesy", "sticker_face", "flower_crown", "love_bug"] },
        { id: "group_costume", title: { en: "Trang phục" }, filter_ids: ["wedding", "cowboy_cowgirl", "giraffe", "clown", "ai_shrek_ogre", "ai_superhero_cape", "ai_pirate_hat"] },
        { id: "group_holiday", title: { en: "Ngày lễ" }, filter_ids: ["easter_bunney_cutout", "easter_chick_cutout", "bearded", "leprechaun", "lucky_face", "ai_sweet_hearts", "elf_cutout", "santa_cutout", "frosty"] },
    ];
    return JSON.stringify({
        allows_custom_filters: true,
        show_filter_button: true,
        sheet_enabled: true,
        open_sheet_immediately: true,
        sheet_filters: filter_groups,
        filter_groups: filter_groups,
        picker_filters: [
            "pb_khung4_scrapbook_do", "pb_khung4_inspire_arena", "pb_khung4_my_vault", "pb_khung4_cham_bi", "pb_khung4_cham_bi_den",
            "pb_khung4_likeble", "pb_khung4_razzle", "pb_khung4_your_title", "pb_khung4_soulmate_film",
            "pb_khung4_mimi", "pb_khung4_fairy_film",
            "pb_khung4_equinox", "pb_khung4_twinkle_booth", "pb_khung4_photoism", "pb_khung4_foto_lush",
            "pb_khung4_i_love_you", "pb_khung4_film", "pb_khung4_dream_cream", "pb_khung4_berry_days", "pb_khung4_scrapbook", "pb_khung4_so_cool",
            "pb_khung4_happy_snap", "pb_khung4_sky_diary", "pb_khung4_4cut", "pb_khung4_holo_4cut", "pb_khung4_scrapbook_ripped_4cut",
            "pb_khung4_ripped_paper_4cut", "pb_khung4_denim_ripped_2x2",
            "pb_khung2_soulmate", "pb_khung2_camera_pic", "pb_khung2_love_postcard",
            "pb_khung2_anhdep", "pb_khung2_anhco", "pb_khung2_di_choi_thoi", "pb_khung2_thelove", "pb_khung2_outfit",
            "pb_khung2_thu_tinh", "pb_khung2_len_do", "pb_khung2_tin_nong", "pb_khung2_thang_ngay_ben_nhau", "pb_khung2_may_anh",
            "pb_khung2_ki_niem", "pb_khung2_khi_tinh_iu_den", "pb_khung2_khi_e_vang", "pb_khung2_dieu_em_uoc_ao",
            "pb_khung3_photo_iphone", "pb_khung3_polaroid2", "pb_khung3_da_bao",
            "pb_khung3_mothaiba",
            "pb_khung3_ngay_mai_tuoi_sang", "pb_khung3_memory", "pb_khung3_Vinyl", "pb_khung3_Polaroid", "pb_khung3_photodump",
            "pb_khung3_love_so_much", "pb_khung3_hoi_ban_than", "pb_khung3_hen_nha",
            "cmt_siuu", "cmt_sontung", "cmt_locket", "cmt_binh_luan_minh_tue", "cmt_xinh",
            "cmt_posst", "cmt_flash", "cmt_duanma", "cmt_dichup", "cmt_chuano",
            "cmt_anhdim",
            "photo_effect_co_dien", "photo_effect_dem_xanh", "photo_effect_film", "photo_effect_matte", "photo_effect_nhat",
            "photo_effect_pastel", "photo_effect_teal_va_cam", "photo_effect_trang_den", "photo_effect_tuong_phan", "photo_effect_am_ap",
            "photo_effect_mat_lanh", "photo_effect_am_mat_ong", "photo_effect_blue_hour", "photo_effect_film_nau", "photo_effect_hong_milk",
            "photo_effect_lo_sang_film", "photo_effect_matcha", "photo_effect_tim_y2k", "photo_effect_xanh_film",
            "pb_khung1_locket_camera", "pb_khung1_spotifyPC", "pb_khung1_spotify_hong", "pb_khung1_camfuji", "pb_khung1_menu_ios",
            "pb_khung1_iphone", "pb_khung1_tivi", "pb_khung1_the_gioi_cua_2_ta", "pb_khung1_Camera_iPhone", "pb_khung1_khong_buong",
            "pb_khung1_selflove", "pb_khung1_thu_tinh", "pb_khung1_ptb", "pb_khung1_oi_tinh_yeu", "pb_khung1_card",
            "pb_khung1_love_e_nhiu", "pb_khung1_ki_niem_tuoi_dep", "pb_khung1_ins", "pb_khung1_hoi_chieu_troi_mua", "pb_khung1_dia",
            "pb_khung1_chuong_cuoi", "pb_khung1_maytinh", "pb_khung1_mat_tin_hieu",
            "weekday_depth", "pb_khung1_chua_som",
            "trend_bang_tin_khan", "trend_ve_giu_xe", "trend_vo_hoc_sinh", "trend_giao_vien_cham_bai", "trend_nhiem_vu_hom_nay_la",
            "trend_hoa_don_di_choi", "trend_binh_luan_duoc_ghim", "trend_camera_an_ninh", "trend_thong_bao_ngan_hang",
            "trend_chat_nhom_leak",
            "pb_khung3_fruit", "pb_khung1_mona_lisa", "pb_khung2_monkey", "pb_khung1_ronaldo_cup", "pb_khung1_messi",
            "pb_khung2_cuoi_vespa",
            "pb_khung1_the_hinh", "pb_khung1_anh_tho", "pb_khung1_matmoc",
            "pb_khung1_cute", "pb_khung1_luffy", "pb_khung1_frame_classic_pb", "pb_khung1_hello_kitty_pastel_ngot_ngao",
            "pb_khung1_hello_kitty_hong_pastel", "pb_khung1_pastel_vien_ren", "pb_khung1_hoa_pastel_vien_xanh_xinh", "pb_khung1_spiderred",
            "pb_khung1_khong_gian_xanh_pastel", "pb_khung1_ngoi_sao_hong_pastel", "pb_khung1_pastel_so_hai_cau", "pb_khung1_shin_chan",
            "pb_khung1_anh_hellokitty_v_sao", "pb_khung1_xanh_tay_sao_vang", "pb_khung1_sinh_nhat_hello_kitty", "pb_khung1_y2k_silver_holo",
            "pb_khung1_denim_ripped", "pb_khung1_film_nostalgia", "pb_khung1_photobooth_cute",
            "ai_fireworks", "ai_harry_potter", "ai_minecraft", "ai_fire_flame", "ai_giant_spider",
            "ai_ocean_underwater", "ai_ufo_alien", "ai_sweet_hearts", "ai_volcano_lava", "ai_rain_storm",
            "ai_fortnite_llama", "ai_watercolor_art", "ai_golden_hour",
            "okay_wig", "influencer", "looks_maxxing", "toothless", "bye_brows",
            "ai_spooky_ghost", "ai_cute_zombie",
            "bowling_ball", "blonde_bleached", "beard", "bob_cut", "buns",
            "tatted", "mohawk", "braces", "ai_rose_flower", "ai_jungle_leaf",
            "pb_khung1_locket", "slimed", "princess", "disco_lights", "cash_money",
            "happy_birthday",
            "cutesy", "sticker_face", "flower_crown", "love_bug",
            "wedding", "cowboy_cowgirl", "giraffe", "clown", "ai_shrek_ogre",
            "ai_superhero_cape", "ai_pirate_hat",
            "easter_bunney_cutout", "easter_chick_cutout", "bearded", "leprechaun", "lucky_face",
            "elf_cutout", "santa_cutout", "frosty"
        ],
        remote_filters: [
            ...AIFilters,
            ...fourFrameFilters,
            ...commentTikTok,
            ...photobooth2Filters,
            ...photobooth3Filters,
            ...singleFrameFilters,
            ...CameraFilters
        ]
    });
})(),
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
$done({
body: JSON.stringify(obj)
});


