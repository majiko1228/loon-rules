/**
 * 淘宝精简 · 闪购与我的淘宝（配合 plugins/Taobao-Home.lpx 使用）
 *
 * 1. 闪购首页流 (waimai-guide.ele.me / mtop.alsc.eleme.miniapp.(collection.)homepagev1|v3)
 *    - 清空搜索框轮播推荐词
 *    - 移除「超抢手」「盒马」双卡模块、右侧悬浮免单浮标与磁力广告位
 *    - 过滤商户流中的横幅滚动广告 (bizCode/cardType == "banner")
 * 2. 我的淘宝主框架 (trade-acs.m.taobao.com / mtop.taobao.reborn.mclaren(.stream))
 *    - 移除「我的订单」下方领券中心红包广告条 (couponCardModule)
 *    - 移除底部「推荐 / 社区广场」Tab 栏 (basementTip)
 * 3. 我的淘宝双列推荐 (guide-acs.m.taobao.com / mtop.relationrecommend.newfacerecommend.recommend)
 *    - 仅在包含 recommend_my_taobao 容器时清空推荐列表并标记末页
 */

const body = $response && $response.body;
const url = ($request && $request.url) || "";

if (!body || typeof body !== "string") {
  $done({});
} else {
  const shangouDropCodes = new Set([
    "miniapp_xsd_super_subsidy_new",
    "frontend_float_template",
    "frontend_magnetic_template",
  ]);
  const mclarenDropModules = new Set(["couponCardModule", "basementTip"]);

  function cleanShangou(obj) {
    const inner = obj && obj.data;
    if (!inner || typeof inner !== "object") return false;
    let changed = false;

    if (inner.structure && Array.isArray(inner.structure.root)) {
      const before = inner.structure.root.length;
      inner.structure.root = inner.structure.root.filter(
        (item) => !(item && shangouDropCodes.has(item.code))
      );
      if (inner.structure.root.length !== before) changed = true;
    }

    const comps = inner.data;
    if (comps && typeof comps === "object") {
      if (comps.frontend_top_search_bar && comps.frontend_top_search_bar.fields) {
        const f = comps.frontend_top_search_bar.fields;
        f.homeBgTextList = [];
        f.homeHotTextList = [];
        f.bgWordsCands = [];
        f.homeCornerHotTextList = [];
        changed = true;
      }

      for (const code of shangouDropCodes) {
        if (Object.prototype.hasOwnProperty.call(comps, code)) {
          delete comps[code];
          changed = true;
        }
      }

      const shopList = comps.frontend_page_shop_list_recommend;
      if (shopList && shopList.fields && Array.isArray(shopList.fields.items)) {
        const before = shopList.fields.items.length;
        shopList.fields.items = shopList.fields.items.filter((item) => {
          if (!item || typeof item !== "object") return true;
          const bizCode = item.bizCode || "";
          const cardType = (item.fields && item.fields.cardType) || "";
          return bizCode !== "banner" && cardType !== "banner";
        });
        if (shopList.fields.items.length !== before) changed = true;
      }
    }

    return changed;
  }

  function cleanMclaren(obj) {
    const d = obj && obj.data;
    if (!d || typeof d !== "object") return false;
    let changed = false;

    if (Array.isArray(d.hierarchy)) {
      const next = [];
      for (const group of d.hierarchy) {
        if (Array.isArray(group)) {
          const filtered = group.filter(
            (m) =>
              !(
                m &&
                (mclarenDropModules.has(m.moduleName) ||
                  m.name === "mtb_2025_coupon_center")
              )
          );
          if (filtered.length !== group.length) changed = true;
          if (filtered.length > 0) next.push(filtered);
        } else if (group && typeof group === "object") {
          if (
            mclarenDropModules.has(group.moduleName) ||
            group.name === "mtb_2025_coupon_center"
          ) {
            changed = true;
          } else {
            next.push(group);
          }
        } else {
          next.push(group);
        }
      }
      if (changed) d.hierarchy = next;
    }

    if (d.hierarchyData && typeof d.hierarchyData === "object") {
      for (const key of mclarenDropModules) {
        if (Object.prototype.hasOwnProperty.call(d.hierarchyData, key)) {
          delete d.hierarchyData[key];
          changed = true;
        }
      }
    }

    return changed;
  }

  function cleanMyRecommend(obj) {
    const c =
      obj &&
      obj.data &&
      obj.data.containers &&
      obj.data.containers.recommend_my_taobao;
    if (!c || typeof c !== "object") return false;
    let changed = false;

    if (c.base && typeof c.base === "object") {
      if (Array.isArray(c.base.sections) && c.base.sections.length > 0) {
        c.base.sections = [];
        changed = true;
      }
      if (c.base.pageParams && typeof c.base.pageParams === "object") {
        c.base.pageParams.isLastPage = "y";
        if ("pageTotal" in c.base.pageParams) c.base.pageParams.pageTotal = "0";
        if ("itemLastCount" in c.base.pageParams) {
          c.base.pageParams.itemLastCount = "0";
        }
        changed = true;
      }
      if (
        c.base.ext &&
        c.base.ext.homePageScrollPosition &&
        Array.isArray(c.base.ext.homePageScrollPosition.positions)
      ) {
        c.base.ext.homePageScrollPosition.positions = [];
        changed = true;
      }
    }

    return changed;
  }

  function pickHandler(reqUrl) {
    if (/mtop\.alsc\.eleme\.miniapp\.(?:collection\.)?homepagev[13]/i.test(reqUrl)) {
      return cleanShangou;
    }
    if (/mtop\.taobao\.reborn\.mclaren/i.test(reqUrl)) {
      return cleanMclaren;
    }
    if (/mtop\.relationrecommend\.newfacerecommend\.recommend/i.test(reqUrl)) {
      return cleanMyRecommend;
    }
    return null;
  }

  const handler = pickHandler(url);
  if (!handler) {
    $done({});
  } else {
    let modified = false;
    let resultBody = body;

    if (body.trimStart().startsWith("{")) {
      try {
        const obj = JSON.parse(body);
        if (handler(obj)) {
          resultBody = JSON.stringify(obj);
          modified = true;
        }
      } catch (e) {}
    } else {
      const sep = body.includes("\r\n\r\n") ? "\r\n\r\n" : "\n\n";
      const nl = sep === "\r\n\r\n" ? "\r\n" : "\n";
      const blocks = body.split(sep);
      const out = blocks.map((block) => {
        if (!block) return block;
        const lines = block.split(nl);
        const dataIdx = [];
        for (let i = 0; i < lines.length; i++) {
          if (lines[i].startsWith("data:")) dataIdx.push(i);
        }
        if (!dataIdx.length) return block;
        const raw = dataIdx
          .map((i) => lines[i].slice(5).trimStart())
          .join("\n");
        let obj;
        try {
          obj = JSON.parse(raw);
        } catch (e) {
          return block;
        }
        if (!handler(obj)) return block;
        modified = true;
        const prefix = lines.slice(0, dataIdx[0]);
        const suffix = lines.slice(dataIdx[dataIdx.length - 1] + 1);
        return prefix.concat(["data: " + JSON.stringify(obj)], suffix).join(nl);
      });
      if (modified) resultBody = out.join(sep);
    }

    $done(modified ? { body: resultBody } : {});
  }
}
