const WORKER_URL = "https://locket-photobooth-worker.td-aheuu.workers.dev/generateFilteredImage";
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
const PB_BASE_URL = "https://raw.githubusercontent.com/td-nqah/ModulesByHeu/main/assets/frames/";
const PB_FRAMES = [
    { id: "photobooth_4cut", name: "Classic 4-Cut", emoji: "ðŸŽžï¸", tint: "#000000" },
    { id: "photobooth_cute", name: "Pastel Cute", emoji: "ðŸŒ¸", tint: "#FFB6C1" },
    { id: "pb_cortis_4cut", name: "Cortis 4-Cut", emoji: "ðŸ“¸", tint: "#1D4ED8" },
    { id: "pb_shinchan_4cut", name: "Shinchan 4-Cut", emoji: "ðŸ–ï¸", tint: "#F59E0B" },
    { id: "pb_supperman_4cut", name: "Superman 4-Cut", emoji: "ðŸ¦¸â™‚ï¸", tint: "#DC2626" },
    { id: "pb_meo_dang_yeu_4cut", name: "MÃ¨o ÄÃ¡ng YÃªu", emoji: "ðŸ±", tint: "#F472B6" },
    { id: "pb_holo_4cut", name: "Hologram 4-Cut", emoji: "âœ¨", tint: "#8B5CF6" },
    { id: "pb_photobooth_hello_kitty", name: "Hello Kitty", emoji: "ðŸŽ€", tint: "#F43F5E" },
    { id: "pb_vintage", name: "Vintage Film", emoji: "ðŸ•°ï¸", tint: "#78350F" },
    { id: "pb_ripped_paper_4cut", name: "Giáº¥y XÃ© Ripped", emoji: "ðŸ“œ", tint: "#D1D5DB" }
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
const reqUrl = (typeof $request !== "undefined" && $request && $request.url) ? $request.url : ((typeof $response !== "undefined" && $response && $response.url) ? $response.url : "");

if (typeof $response === "undefined") {
    if (reqUrl.includes("generateFilteredImage") || reqUrl.includes("applyFilter") || reqUrl.includes("createOverlay")) {
        $done({
            response: {
                status: 200,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ result: { status: "success" }, status: "success" })
            }
        });
    } else if (reqUrl.includes("getFilters") || reqUrl.includes("createFilter")) {
        $done({
            response: {
                status: 200,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    result: { data: { filters: generatedPbFilters }, status: 200 },
                    data: { filters: generatedPbFilters },
                    status: 200
                })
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
// 2. Response: má»Ÿ khÃ³a Sticker, Filter AI, Photobooth 4 Ã”, unblur & cáº¥p quyá»n VIP
else if (reqUrl.includes("getFilters") || reqUrl.includes("createFilter")) {
    $done({
        status: 200,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            result: { data: { filters: generatedPbFilters }, status: 200 },
            data: { filters: generatedPbFilters },
            status: 200
        })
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

    $done({
        status: status,
        headers: ($response && $response.headers) || {},
        body: body
    });
}

