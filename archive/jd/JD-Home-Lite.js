// 京东 iOS 首页精简。仅处理命名接口，解析失败时放行。
(function () {
  const id = ($request.url.match(/[?&]functionId=([\w]+)(?:&|$)/) || [])[1];
  const raw = $response.body;
  if (!id || !raw || typeof raw !== "string" || raw.length > 2500000) return $done({});
  let root, b64 = false, changed = false;
  try {
    try { root = JSON.parse(raw); }
    catch (_) {
      if (!/^[A-Za-z0-9+/=\s]+$/.test(raw)) return $done({});
      root = JSON.parse(decodeURIComponent(escape(atob(raw))));
      b64 = true;
    }
    if (!root || typeof root !== "object") return $done({});
    const data = root.data && typeof root.data === "object" && !root.floorList ? root.data : root;
    function remove(o, keys) {
      for (const k of keys) if (Object.prototype.hasOwnProperty.call(o, k)) {
        delete o[k]; changed = true;
      }
    }
    function filter(o, key, drop) {
      if (!Array.isArray(o[key])) return;
      const kept = o[key].filter(x => !x || !drop(x));
      if (kept.length < o[key].length && kept.length) {
        o[key] = kept; changed = true;
      }
    }
    if (id === "welcomeHome" && Array.isArray(data.floorList)) {
      const promo = ["bottomXview","float","photoCeiling","ruleFloat",
        "searchIcon","topRotate","tabBarAtmosphere","banner","live","liveFloor"];
      // 识别本机下发的广告楼层，也兼容替换了 ID 的直播和横幅。
      const blocks = [13849,12423,12538,12297,12629,12074,12425];
      function isPromoBlock(f) {
        if (blocks.includes(Number(f.floorId))) return true;
        const rows = f.content && f.content.subFloors;
        return Array.isArray(rows) && rows.some(row => row && Array.isArray(row.data) &&
          row.data.some(card => card && (card.channelName === "京东直播" || card.showName === "直播" ||
            card.leftLiveJson || card.rightLiveJson || (Array.isArray(card.banners) && card.banners.length))));
      }
      // 顶部保留京东原生的首页、秒送及其跳转参数。第二行保留分类入口。
      const tabs = data.multipleTabs && data.multipleTabs.content;
      if (tabs && Array.isArray(tabs.data) && tabs.data.some(t => t && t.tabName === "首页")) {
        tabs.data = tabs.data.filter(t => t && (t.tabName === "首页" || t.tabName === "秒送"));
        if (tabs.data.length === 1) tabs.allowSlipSwitch = 0;
        changed = true;
      }
      for (const f of data.floorList) {
        if (f && f.type === "topTab" && f.rightCorner === "分类" && Array.isArray(f.content) &&
            f.content.some(c => c && c.cName === "推荐")) {
          f.content = f.content.filter(c => c && c.cName === "推荐");
          changed = true;
        }
      }
      // 双列商品流属于首页的 recommend 楼层，与分类栏的「推荐」标签分开处理。
      filter(data, "floorList", f => f.type === "recommend" || f.functionId === "indexRecommend" ||
        promo.includes(f.type) ||
        (f.type === "topTab" && f.rightCorner !== "分类") ||
        (f.type === "hybrid" && isPromoBlock(f)));
      remove(data, ["topBgImgBig","topBgImgFold","promotionTabs","popMessageBig",
        "webViewFloorList","pullBubble","appCenterAnimations","tagAnimations",
        "recommendParam","pullRecommend","recommendAB"]);
      // 同时清理首页首屏的预载商品，避免移除楼层后仍然显示旧商品。
      for (const key of ["coreFloorSkuList", "skuImgList", "wareInfoList"]) {
        if (Array.isArray(data[key]) && data[key].length) { data[key] = []; changed = true; }
      }
      if (data.skuImgShowMap && typeof data.skuImgShowMap === "object") {
        data.skuImgShowMap = {}; changed = true;
      }
    }
    if (id === "searchBoxWord") {
      remove(data, ["searchIconImg","smartIconImg","labelShowMax","labelDayMax"]);
      if (Array.isArray(data.searchWordList)) { data.searchWordList = []; changed = true; }
      if (Array.isArray(data.biSearchWordList)) { data.biSearchWordList = []; changed = true; }
    }
    // 仅对已观察到的首页瀑布流返回空列表，保留响应码和其他元数据。
    if (id === "uniformRecommend9" && Array.isArray(data.wareInfoList)) {
      data.wareInfoList = [];
      if (Array.isArray(data.adIds)) data.adIds = [];
      if ("hasMore" in data) data.hasMore = false;
      if ("isRetry" in data) data.isRetry = false;
      changed = true;
    }
    if (!changed) return $done({});
    const output = JSON.stringify(root);
    return $done({body: b64 ? btoa(unescape(encodeURIComponent(output))) : output});
  } catch (_) { return $done({}); }
})();
