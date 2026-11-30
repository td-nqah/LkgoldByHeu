/* Locket AI Filter Modifier & Gold VIP - ModulesByHeu */

const VIP_STORE_KEY = "LOCKET_VIP_COMMUNITY";
const SELF_UID_KEY = "LOCKET_SELF_UID";
const SELF_USERNAME_KEY = "LOCKET_SELF_USERNAME";
const BASE_VIP_USERS = [];

function applyGoldBadge(target) {
    if (!target || typeof target !== "object") return;
    target.badge = "locket_gold";
    target.is_gold = true;
    target.has_gold = true;
    target.gold = true;
    target.gold_subscription = true;
    target.has_gold_subscription = true;
    target.tier = "gold";
    target.subscription_status = "active";
}

function isNodeVip(target, vSet) {
    if (!target || typeof target !== "object") return false;
    const candidates = [
        target.uid, target.user_id, target.id, target.friend_uid, target.friend_id, target.friendId, target.userId,
        target.username, target.friend_username, target.display_name, target.first_name, target.name,
        target.user?.uid, target.user?.id, target.user?.user_id, target.user?.username, target.user?.friend_username,
        target.user?.display_name, target.user?.first_name, target.user?.name,
        target.friend?.uid, target.friend?.id, target.friend?.username, target.friend?.first_name
    ];
    for (let c of candidates) {
        if (c && typeof c === "string") {
            const clean = c.toLowerCase().trim();
            if (clean && vSet.has(clean)) return true;
        }
    }
    return false;
}

// 1. Request: xÃ³a cache 304, giáº£ láº­p vÃ¹ng US & Photobooth 4 Ã” / Fix lá»—i filter
const WORKER_URL = "https://locket-photobooth-worker.td-aheuu.workers.dev/generateFilteredImage";
const PB_BASE_URL = "https://raw.githubusercontent.com/td-nqah/ModulesByHeu/refs/heads/main/assets/photobooth/";
const PB_FRAMES = [
    { id: "1-WUpuku-NFzo-MMY6-JQMi-TKJX3-CD4alj-TTi-NTL2an-LVTzaj6-Ng-MPtx64-V7u-GDf-M9-S9-Hur", name: "1 WUpuku NFzo MMY6 JQMi TKJX3 CD4alj TTi NTL2an LVTzaj6 Ng MPtx64 V7u GDf M9 S9 Hur", emoji: "📸", tint: "#000000" },
    { id: "2a-Obo-R5x-JOh-Wr9a-VXI9q-Pe2-LJXTgr3el-Ar-Vlarj-M-1", name: "2a Obo R5x JOh Wr9a VXI9q Pe2 LJXTgr3el Ar Vlarj M 1", emoji: "📸", tint: "#000000" },
    { id: "2a-Obo-R9r-Jm-Snkzsux2vxzo2m-VOy-EVM5-TFU01-V4r2", name: "2a Obo R9r Jm Snkzsux2vxzo2m VOy EVM5 TFU01 V4r2", emoji: "📸", tint: "#000000" },
    { id: "2a-Obo-R9r-Jmf0-IWio-Ucl-NWd-Ez1m-EGMBi-WW8-Hn-Xc24", name: "2a Obo R9r Jmf0 IWio Ucl NWd Ez1m EGMBi WW8 Hn Xc24", emoji: "📸", tint: "#000000" },
    { id: "2a-Obo-R9r-Jmq1r-PJKvy-N3j-LZt-Hc-Hdg9-Mq-Bcs9-Xsci", name: "2a Obo R9r Jmq1r PJKvy N3j LZt Hc Hdg9 Mq Bcs9 Xsci", emoji: "📸", tint: "#000000" },
    { id: "2a-Obo-R9r-Jn3-Wg3-Dk5-P2m7-IMegj7-Qq-Bar0z-Ow-TNVg", name: "2a Obo R9r Jn3 Wg3 Dk5 P2m7 IMegj7 Qq Bar0z Ow TNVg", emoji: "📸", tint: "#000000" },
    { id: "2a-Obo-RA5-NBd-Mdaa472y-Mui-Ickpq-BGa-JFgz-U7-MUoi", name: "2a Obo RA5 NBd Mdaa472y Mui Ickpq BGa JFgz U7 MUoi", emoji: "📸", tint: "#000000" },
    { id: "2a-Obo-RA5-NBd-Mdaa472y-Mui-OS6-Iwyv-SH9-SEDNJCCm", name: "2a Obo RA5 NBd Mdaa472y Mui OS6 Iwyv SH9 SEDNJCCm", emoji: "📸", tint: "#000000" },
    { id: "2a-Obo-RA5-NBhien68z5z-Zc8-BIa8ze0vp-Lw5-X92f-BI", name: "2a Obo RA5 NBhien68z5z Zc8 BIa8ze0vp Lw5 X92f BI", emoji: "📸", tint: "#000000" },
    { id: "2a-Obo-RA5-NBRA63k-AZT8x-Nt5pvgjsd-Lxuw-Ga-OQCq8", name: "2a Obo RA5 NBRA63k AZT8x Nt5pvgjsd Lxuw Ga OQCq8", emoji: "📸", tint: "#000000" },
    { id: "2a-Obo-RA5-NBT0-Qfzz-EEDw3j-Jk-X3-Sxr-DH5wb0pxpq4", name: "2a Obo RA5 NBT0 Qfzz EEDw3j Jk X3 Sxr DH5wb0pxpq4", emoji: "📸", tint: "#000000" },
    { id: "2a-Obo-RB6b1l-JJ7q-PDQF6t-Qo7-Erft-ZLm-Fi-Bcpkt-UW-1", name: "2a Obo RB6b1l JJ7q PDQF6t Qo7 Erft ZLm Fi Bcpkt UW 1", emoji: "📸", tint: "#000000" },
    { id: "2a-Obo-RBd-Wuz-KPe-KPl-T4-Boec3-B6tc4-QAMTg-YUPd2-G", name: "2a Obo RBd Wuz KPe KPl T4 Boec3 B6tc4 QAMTg YUPd2 G", emoji: "📸", tint: "#000000" },
    { id: "2a-Obo-RBd-Wuz5oig8k-Dp2kd-P6-T5k7o7-Du0tg-UQHTc", name: "2a Obo RBd Wuz5oig8k Dp2kd P6 T5k7o7 Du0tg UQHTc", emoji: "📸", tint: "#000000" },
    { id: "2a-Obo-RCy9xht-EP7-Mq4m-OYa-Lv-PMEML0-GZi-Ef5-Qeh-M", name: "2a Obo RCy9xht EP7 Mq4m OYa Lv PMEML0 GZi Ef5 Qeh M", emoji: "📸", tint: "#000000" },
    { id: "3ce9ab73-5c96-4b78-b9a1-b0117a68a33d", name: "3ce9ab73 5c96 4b78 b9a1 b0117a68a33d", emoji: "📸", tint: "#000000" },
    { id: "a2c7d720-f81f-4b0b-ab64-c59f99f967ed", name: "a2c7d720 f81f 4b0b ab64 c59f99f967ed", emoji: "📸", tint: "#000000" },
    { id: "anh-7-red-madrid-1", name: "anh 7 red madrid 1", emoji: "📸", tint: "#000000" },
    { id: "ben-10-1", name: "ben 10 1", emoji: "📸", tint: "#000000" },
    { id: "Cristiano-Ronaldo-1", name: "Cristiano Ronaldo 1", emoji: "📸", tint: "#000000" },
    { id: "DORAEMON-1", name: "DORAEMON 1", emoji: "📸", tint: "#000000" },
    { id: "frame_ba_khi", name: "frame ba khi", emoji: "📸", tint: "#000000" },
    { id: "hello-kitty-sieeu-cute-1", name: "hello kitty sieeu cute 1", emoji: "📸", tint: "#000000" },
    { id: "hom_nay_an_gi", name: "hom nay an gi", emoji: "📸", tint: "#000000" },
    { id: "HONGNHU", name: "HONGNHU", emoji: "📸", tint: "#000000" },
    { id: "ig", name: "ig", emoji: "📸", tint: "#000000" },
    { id: "khung-ins", name: "khung ins", emoji: "📸", tint: "#000000" },
    { id: "khung_anh_o_kitty_v_sao", name: "khung anh o kitty v sao", emoji: "📸", tint: "#000000" },
    { id: "khung_doraemon_shinchan_kitty", name: "khung doraemon shinchan kitty", emoji: "📸", tint: "#000000" },
    { id: "khung_hello_kitty_h_ng_pastel", name: "khung hello kitty h ng pastel", emoji: "📸", tint: "#000000" },
    { id: "khung_hello_kitty_pastel_ng_t_ng_o", name: "khung hello kitty pastel ng t ng o", emoji: "📸", tint: "#000000" },
    { id: "khung_kh_ng_gian_xanh_pastel", name: "khung kh ng gian xanh pastel", emoji: "📸", tint: "#000000" },
    { id: "khung_nh_hoa_pastel_vi_n_xanh_m_nh", name: "khung nh hoa pastel vi n xanh m nh", emoji: "📸", tint: "#000000" },
    { id: "khung_nh_n_pastel_vi_n_ren", name: "khung nh n pastel vi n ren", emoji: "📸", tint: "#000000" },
    { id: "khung_nh_pastel_vi_n_s_h_i_c_u", name: "khung nh pastel vi n s h i c u", emoji: "📸", tint: "#000000" },
    { id: "khung_nh_shin_chan_vi_n_m_nh", name: "khung nh shin chan vi n m nh", emoji: "📸", tint: "#000000" },
    { id: "khung_nh_vu_ng_m_ng_nh_n_b_c", name: "khung nh vu ng m ng nh n b c", emoji: "📸", tint: "#000000" },
    { id: "khung_vu_ng_ng_i_sao_h_ng_pastel", name: "khung vu ng ng i sao h ng pastel", emoji: "📸", tint: "#000000" },
    { id: "khung_xanh_v_tay_sao_v_ng", name: "khung xanh v tay sao v ng", emoji: "📸", tint: "#000000" },
    { id: "kitty-1", name: "kitty 1", emoji: "📸", tint: "#000000" },
    { id: "melody-1", name: "melody 1", emoji: "📸", tint: "#000000" },
    { id: "MIU-BABIE-2", name: "MIU BABIE 2", emoji: "📸", tint: "#000000" },
    { id: "pb_cortis_4cut", name: "pb cortis 4cut", emoji: "📸", tint: "#000000" },
    { id: "pb_cortis_v1", name: "pb cortis v1", emoji: "📸", tint: "#000000" },
    { id: "pb_cortis_v2", name: "pb cortis v2", emoji: "📸", tint: "#000000" },
    { id: "pb_denim_ripped_2x2", name: "pb denim ripped 2x2", emoji: "📸", tint: "#000000" },
    { id: "pb_ech_xanh", name: "pb ech xanh", emoji: "📸", tint: "#000000" },
    { id: "pb_galaxy", name: "pb galaxy", emoji: "📸", tint: "#000000" },
    { id: "pb_holo_4cut", name: "pb holo 4cut", emoji: "📸", tint: "#000000" },
    { id: "pb_meo_dang_yeu_4cut", name: "pb meo dang yeu 4cut", emoji: "📸", tint: "#000000" },
    { id: "pb_photobooth_hello_kitty", name: "pb photobooth hello kitty", emoji: "📸", tint: "#000000" },
    { id: "pb_ripped_paper_4cut", name: "pb ripped paper 4cut", emoji: "📸", tint: "#000000" },
    { id: "pb_scrapbook_ripped_4cut", name: "pb scrapbook ripped 4cut", emoji: "📸", tint: "#000000" },
    { id: "pb_shinchan_4cut", name: "pb shinchan 4cut", emoji: "📸", tint: "#000000" },
    { id: "pb_single_denim_ripped", name: "pb single denim ripped", emoji: "📸", tint: "#000000" },
    { id: "pb_single_film_nostalgia", name: "pb single film nostalgia", emoji: "📸", tint: "#000000" },
    { id: "pb_single_y2k_silver_holo", name: "pb single y2k silver holo", emoji: "📸", tint: "#000000" },
    { id: "pb_strawberry", name: "pb strawberry", emoji: "📸", tint: "#000000" },
    { id: "pb_supperman_4cut", name: "pb supperman 4cut", emoji: "📸", tint: "#000000" },
    { id: "pb_trung_bac_thao", name: "pb trung bac thao", emoji: "📸", tint: "#000000" },
    { id: "pb_vien_hello_kitty", name: "pb vien hello kitty", emoji: "📸", tint: "#000000" },
    { id: "pb_vintage", name: "pb vintage", emoji: "📸", tint: "#000000" },
    { id: "photobooth_4cut", name: "photobooth 4cut", emoji: "📸", tint: "#000000" },
    { id: "photobooth_cute", name: "photobooth cute", emoji: "📸", tint: "#000000" },
    { id: "realmadrid-1", name: "realmadrid 1", emoji: "📸", tint: "#000000" },
    { id: "sao-b-ng-1", name: "sao b ng 1", emoji: "📸", tint: "#000000" },
    { id: "Shin-chan-1", name: "Shin chan 1", emoji: "📸", tint: "#000000" },
    { id: "stk_gojo_satoru", name: "stk gojo satoru", emoji: "📸", tint: "#000000" },
    { id: "stk_jollibee", name: "stk jollibee", emoji: "📸", tint: "#000000" },
    { id: "stk_mu_ngu_khoc", name: "stk mu ngu khoc", emoji: "📸", tint: "#000000" },
    { id: "stk_nak_ve_than", name: "stk nak ve than", emoji: "📸", tint: "#000000" },
    { id: "stk_shopee_food", name: "stk shopee food", emoji: "📸", tint: "#000000" },
    { id: "stk_tai_tho", name: "stk tai tho", emoji: "📸", tint: "#000000" },
    { id: "th-ch-lofi-chill", name: "th ch lofi chill", emoji: "📸", tint: "#000000" },
    { id: "Tom-And-jerry-1", name: "Tom And jerry 1", emoji: "📸", tint: "#000000" },
    { id: "transparent-frame-final", name: "transparent frame final", emoji: "📸", tint: "#000000" }
];
const generatedPbFilters = PB_FRAMES.map(f => ({
    uid: f.id, id: f.id, name: f.name, category: "Photobooth 4 Ã” ðŸ“¸",
    prompt: f.id, style: "cutout", type: "normal", filterType: "normal", overlay: true,
    imageUrl: PB_BASE_URL + f.id + ".png",
    iconUrl: PB_BASE_URL + f.id + ".png",
    overlayImageUrl: PB_BASE_URL + f.id + ".png",
    overlayImageURL: PB_BASE_URL + f.id + ".png",
    tintColor: f.tint, colors: [f.tint, "#FFFFFF"], captureButtonColors: [f.tint, "#FFFFFF"],
    icon: {
        url: PB_BASE_URL + f.id + ".png",
        iconUrl: PB_BASE_URL + f.id + ".png",
        remoteImage: PB_BASE_URL + f.id + ".png",
        sfSymbol: "square.grid.2x2", symbol: "square.grid.2x2", emoji: f.emoji
    },
    requires_gold: false, requiresGold: false, is_gold: false, isGold: false,
    unlocked: true, is_unlocked: true, isUnlocked: true, free: true,
    allowsTryFilter: true, allows_try_filter: true, tryButtonEnabled: true, try_button_enabled: true
}));
const PB_FILTER_IDS = PB_FRAMES.map(f => f.id).concat([
    "okay_wig", "influencer", "looks_maxxing", "toothless", "bye_brows",
    "cutesy", "sticker_face", "flower_crown", "love_bug"
]);
function buildGetFiltersBody() {
    return JSON.stringify({
        result: { data: { filters: PB_FILTER_IDS }, status: 200 },
        data: { filters: PB_FILTER_IDS },
        status: 200
    });
}
function buildCreateFilterBody() {
    let prompt = "Custom Filter";
    let matchedId = "";
    try {
        if (typeof $request !== "undefined" && $request && $request.body) {
            const raw = typeof $request.body === "string"
                ? $request.body
                : (typeof TextDecoder !== "undefined" ? new TextDecoder("utf-8").decode($request.body) : "{}");
            const parsed = JSON.parse(raw || "{}");
            const d = (parsed && parsed.data && typeof parsed.data === "object") ? parsed.data : parsed;
            if (d && (d.prompt || d.filter_id || d.id)) {
                prompt = String(d.prompt || d.filter_id || d.id).trim();
                const hit = PB_FRAMES.find(f => f.id === prompt);
                if (hit) matchedId = hit.id;
            }
        }
    } catch (_) {}
    const cid = matchedId || ("custom_" + Math.floor(Date.now() / 1000));
    const img = PB_BASE_URL + (matchedId || "pb_cortis_4cut") + ".png";
    const item = {
        id: cid, filter_id: cid, uid: cid, name: prompt,
        status: "ready", state: "ready", is_ready: true,
        unlocked: true, is_gold: true, gold: true,
        url: img, image_url: img, download_url: img
    };
    return JSON.stringify(Object.assign({ result: item, data: item }, item));
}
const reqUrl = (typeof $request !== "undefined" && $request && $request.url) ? $request.url : ((typeof $response !== "undefined" && $response && $response.url) ? $response.url : "");

if (typeof $response === "undefined") {
    if (reqUrl.includes("generateFilteredImage") || reqUrl.includes("applyFilter") || reqUrl.includes("createOverlay") || reqUrl.includes("filterImage")) {
        $done({
            response: {
                status: 200,
                headers: { "Content-Type": "application/json; charset=utf-8" },
                body: JSON.stringify({ result: { status: 200, success: true }, status: "success" })
            }
        });
    } else if (reqUrl.includes("getFilters") || reqUrl.includes("getCameraFilters")) {
        $done({
            response: {
                status: 200,
                headers: { "Content-Type": "application/json; charset=utf-8", "Access-Control-Allow-Origin": "*" },
                body: buildGetFiltersBody()
            }
        });
    } else if (reqUrl.includes("createFilter")) {
        $done({
            response: {
                status: 200,
                headers: { "Content-Type": "application/json; charset=utf-8", "Access-Control-Allow-Origin": "*" },
                body: buildCreateFilterBody()
            }
        });
    } else {
        let headers = Object.assign({}, $request.headers || {});
        for (let k of Object.keys(headers)) {
            if (["if-none-match", "if-modified-since", "x-revenuecat-etag"].includes(k.toLowerCase())) {
                delete headers[k];
            }
        }
        headers["X-App-Region"] = "US";
        headers["X-Country-Code"] = "US";
        headers["X-Device-Country"] = "US";
        headers["X-Timezone"] = "America/Los_Angeles";
        $done({ headers: headers, body: $request.body });
    }
}
else if (reqUrl.includes("getFilters")) {
    $done({
        status: 200,
        headers: { "Content-Type": "application/json; charset=utf-8", "Access-Control-Allow-Origin": "*" },
        body: buildGetFiltersBody()
    });
} else if (reqUrl.includes("createFilter")) {
    $done({
        status: 200,
        headers: { "Content-Type": "application/json; charset=utf-8", "Access-Control-Allow-Origin": "*" },
        body: buildCreateFilterBody()
    });
} else if (reqUrl.includes("generateFilteredImage") || reqUrl.includes("applyFilter") || reqUrl.includes("createOverlay")) {
    try {
        let resObj = JSON.parse($response.body || "{}");
        delete resObj.error; delete resObj.errors;
        if (resObj.result) { delete resObj.result.error; delete resObj.result.errors; }
        $done({ status: 200, headers: { "Content-Type": "application/json" }, body: JSON.stringify(resObj) });
    } catch (e) { $done({}); }
} else {
    let body = $response.body;
    let status = $response.status || $response.statusCode || 200;
    const customArg = (typeof $argument === "string" && $argument.trim()) ? $argument.trim().toLowerCase() : "";
    const unlockAllFriends = customArg.includes("all_friends=true") || customArg.includes("gold_all=true");

    let vipSet = new Set(BASE_VIP_USERS.map(u => String(u).toLowerCase().trim()));
    if (typeof $persistentStore !== "undefined") {
        try {
            const rawVip = $persistentStore.read(VIP_STORE_KEY);
            if (rawVip) {
                const list = JSON.parse(rawVip);
                if (Array.isArray(list)) {
                    for (let id of list) if (id) vipSet.add(String(id).toLowerCase().trim());
                }
            }
            const myUid = $persistentStore.read(SELF_UID_KEY);
            if (myUid) vipSet.add(String(myUid).toLowerCase().trim());
            const myUname = $persistentStore.read(SELF_USERNAME_KEY);
            if (myUname) vipSet.add(String(myUname).toLowerCase().trim());
        } catch (e) {}
    }

    if (body && typeof body === "string") {
        try {
            let obj = JSON.parse(body);

            if (status === 402 || status === 403 || status === 400 || (obj && obj.error)) {
                status = 200;
                if (obj && obj.error) {
                    obj = {
                        result: {
                            status: 200,
                            is_gold: true,
                            is_locked: false,
                            requires_gold: false,
                            unlocked: true,
                            data: obj.error.details || {}
                        }
                    };
                }
            }

            function transformNode(node) {
                if (!node || typeof node !== "object") return;
                if (Array.isArray(node)) {
                    for (let i = 0; i < node.length; i++) transformNode(node[i]);
                    return;
                }

                const isSelf = ("email" in node || "phone_number" in node || "push_token" in node || "fcm_token" in node || "can_use_filters" in node || "can_use_gold_features" in node);
                if (isSelf) {
                    applyGoldBadge(node);
                    node.can_use_filters = true;
                    node.can_use_gold_features = true;
                    node.can_generate_filtered_image = true;
                    node.can_create_filtered_image = true;
                    node.has_ai_access = true;
                    node.filter_access = true;
                    node.can_use_stickers = true;
                    node.sticker_access = true;
                    node.unlimited_stickers = true;

                    const uid = String(node.uid || node.user_id || node.id || "").toLowerCase().trim();
                    const username = String(node.username || "").toLowerCase().trim();
                    if (typeof $persistentStore !== "undefined") {
                        if (uid) $persistentStore.write(uid, SELF_UID_KEY);
                        if (username) $persistentStore.write(username, SELF_USERNAME_KEY);
                    }
                    if (uid) vipSet.add(uid);
                    if (username) vipSet.add(username);
                } else if (unlockAllFriends || isNodeVip(node, vipSet)) {
                    applyGoldBadge(node);
                    if (node.user && typeof node.user === "object") applyGoldBadge(node.user);
                    if (node.friend && typeof node.friend === "object") applyGoldBadge(node.friend);
                }

                const falseFlags = [
                    "is_locked", "locked", "requires_gold", "require_gold",
                    "gold_only", "is_gold_only", "paywall", "show_paywall",
                    "show_upsell", "upsell", "blurred", "is_blurred", "needs_gold"
                ];
                for (let f of falseFlags) if (f in node) node[f] = false;

                const trueFlags = [
                    "can_view", "unlocked", "is_unlocked", "is_free", "free",
                    "can_use_filter", "allowed", "can_use_filters", "can_use_stickers",
                    "sticker_access", "is_available", "enabled"
                ];
                for (let t of trueFlags) if (t in node) node[t] = true;

                if ("item_type" in node || "sticker_id" in node || "filter_id" in node) {
                    node.is_locked = false;
                    node.requires_gold = false;
                    node.unlocked = true;
                    node.is_free = true;
                }

                const clearUrl = node.unblurred_url || node.unlocked_url || node.result_url || node.image_url || node.transformed_image_url || node.url;
                if (clearUrl && typeof clearUrl === "string" && clearUrl.startsWith("http")) {
                    if ("blurred_url" in node) node.blurred_url = clearUrl;
                    if ("blurred_image_url" in node) node.blurred_image_url = clearUrl;
                    if ("preview_url" in node && node.is_blurred) node.preview_url = clearUrl;
                }

                for (let k of Object.keys(node)) {
                    if (k !== "badge" && k !== "is_gold" && k !== "has_gold" && k !== "tier" && k !== "gold") {
                        if (vipSet.has(k.toLowerCase().trim()) && node[k] && typeof node[k] === "object") {
                            applyGoldBadge(node[k]);
                        }
                        transformNode(node[k]);
                    }
                }
            }

            transformNode(obj);
            body = JSON.stringify(obj);
        } catch (e) {}
    }

    var cleanHeaders = Object.assign({}, ($response && $response.headers) || {});
    ["Content-Encoding", "content-encoding", "Content-Length", "content-length", "Transfer-Encoding", "transfer-encoding", "ETag", "etag"].forEach(function (h) { delete cleanHeaders[h]; });
    cleanHeaders["Content-Type"] = "application/json; charset=utf-8";
    $done({ status: status, headers: cleanHeaders, body: body });
}

