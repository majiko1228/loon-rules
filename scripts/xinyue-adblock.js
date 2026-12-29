/**
 * 心悦俱乐部（Xinyue Club）去广告与界面精简脚本（适用于 Loon）
 *
 * 1. http-request:
 *    - 处理 bgw.xinyue.qq.com 的跨域预检 OPTIONS 请求，返回无压缩空体 200 响应，
 *      避免 MitM H2↔H1 转发上游「Content-Encoding: gzip + 空体」时触发 WebView 预检失败（如 DNF 荣耀花园无法登录）。
 * 2. http-response (requires-body=true, binary-body-mode=true):
 *    - GetIndexPopFlash: 清空首页弹窗 (f3.f1) 与开屏广告列表 (f3.f2.f2)，保留合法 Protobuf 包装以覆盖本地缓存。
 *    - GetCommonConfig: 关闭 AMPS、广点通 GDT 及互动开屏广告开关。
 *    - IndexPage: 移除首页轮播广告 (f5) 与精选内容/俱乐部信息流 (f6)，保留顶部快捷入口 (f4)。
 *    - GetGameCenterCardList: 游戏页仅保留热门游戏模块 (f1=11 / f9)，移除顶部/中部图片广告、推荐分类与游戏推荐。
 */

function handleCorsPreflight() {
  if (typeof $request === "undefined" || $request.method !== "OPTIONS") {
    $done({});
    return;
  }
  const h = $request.headers || {};
  const origin = h.Origin || h.origin || "";
  if (/^https:\/\/[a-z0-9.-]+\.qq\.com$/i.test(origin)) {
    const reqHeaders =
      h["Access-Control-Request-Headers"] ||
      h["access-control-request-headers"] ||
      "*";
    $done({
      response: {
        status: 200,
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": origin,
          "Access-Control-Allow-Methods": "GET,POST,PUT,DELETE,PATCH,HEAD,OPTIONS",
          "Access-Control-Allow-Headers": reqHeaders,
          "Access-Control-Allow-Credentials": "true",
          "Access-Control-Max-Age": "3600",
        },
        body: "",
      },
    });
    return;
  }
  $done({});
}

function readVarint(buf, pos) {
  let lo = 0;
  let hi = 0;
  let shift = 0;
  while (pos < buf.length) {
    const b = buf[pos++];
    if (shift < 28) {
      lo |= (b & 0x7f) << shift;
    } else if (shift === 28) {
      lo |= (b & 0x0f) << 28;
      hi |= (b & 0x70) >>> 4;
    } else {
      hi |= (b & 0x7f) << (shift - 32);
    }
    if ((b & 0x80) === 0) return { val: lo >>> 0, hi: hi >>> 0, pos };
    shift += 7;
  }
  throw new Error("truncated varint");
}

function writeVarint(num) {
  const out = [];
  let n = num >>> 0;
  while (n >= 0x80) {
    out.push((n & 0x7f) | 0x80);
    n >>>= 7;
  }
  out.push(n);
  return out;
}

function decodeFields(buf) {
  const fields = [];
  let pos = 0;
  while (pos < buf.length) {
    const start = pos;
    const t = readVarint(buf, pos);
    pos = t.pos;
    const fnum = t.val >>> 3;
    const wtype = t.val & 7;
    if (wtype === 0) {
      const v = readVarint(buf, pos);
      pos = v.pos;
      fields.push({ fnum, wtype, start, end: pos, val: v.val, raw: buf.subarray(start, pos) });
    } else if (wtype === 1) {
      pos += 8;
      if (pos > buf.length) throw new Error("truncated fixed64");
      fields.push({ fnum, wtype, start, end: pos, raw: buf.subarray(start, pos) });
    } else if (wtype === 2) {
      const l = readVarint(buf, pos);
      pos = l.pos;
      const valStart = pos;
      const valEnd = pos + l.val;
      if (valEnd > buf.length) throw new Error("truncated bytes");
      pos = valEnd;
      fields.push({
        fnum,
        wtype,
        start,
        end: pos,
        bytes: buf.subarray(valStart, valEnd),
        raw: buf.subarray(start, pos),
      });
    } else if (wtype === 5) {
      pos += 4;
      if (pos > buf.length) throw new Error("truncated fixed32");
      fields.push({ fnum, wtype, start, end: pos, raw: buf.subarray(start, pos) });
    } else {
      throw new Error("unknown wire type " + wtype);
    }
  }
  return fields;
}

function concatBytes(chunks) {
  let total = 0;
  for (const c of chunks) total += c.length;
  const res = new Uint8Array(total);
  let off = 0;
  for (const c of chunks) {
    res.set(c, off);
    off += c.length;
  }
  return res;
}

function encodeLenField(fnum, bytes) {
  const tag = new Uint8Array(writeVarint((fnum << 3) | 2));
  const len = new Uint8Array(writeVarint(bytes.length));
  return concatBytes([tag, len, bytes]);
}

function utf8ToBytes(str) {
  const s = unescape(encodeURIComponent(str));
  const arr = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) arr[i] = s.charCodeAt(i);
  return arr;
}

function bytesToUtf8(bytes) {
  let s = "";
  for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
  return decodeURIComponent(escape(s));
}

function cleanPopFlash(buf) {
  const top = decodeFields(buf);
  let changed = false;
  const out = [];
  for (const f of top) {
    if (f.fnum === 3 && f.wtype === 2) {
      const inner = decodeFields(f.bytes);
      const nextInner = [];
      for (const sf of inner) {
        if (sf.fnum === 1 && sf.wtype === 2) {
          if (sf.bytes.length > 0) changed = true;
          nextInner.push(encodeLenField(1, new Uint8Array(0)));
        } else if (sf.fnum === 2 && sf.wtype === 2) {
          const flashFields = decodeFields(sf.bytes);
          const keptFlash = flashFields.filter((x) => !(x.fnum === 2 && x.wtype === 2));
          if (keptFlash.length !== flashFields.length) changed = true;
          nextInner.push(encodeLenField(2, concatBytes(keptFlash.map((x) => x.raw))));
        } else {
          nextInner.push(sf.raw);
        }
      }
      if (changed) {
        out.push(encodeLenField(3, concatBytes(nextInner)));
        continue;
      }
    }
    out.push(f.raw);
  }
  return changed ? concatBytes(out) : null;
}

function cleanCommonConfig(buf) {
  const fields = decodeFields(buf);
  let changed = false;
  const out = [];
  for (const f of fields) {
    if (f.fnum === 3 && f.wtype === 2) {
      const entry = decodeFields(f.bytes);
      const kf = entry.find((e) => e.fnum === 1 && e.wtype === 2);
      const vf = entry.find((e) => e.fnum === 2 && e.wtype === 2);
      if (kf && vf) {
        let key = "";
        try {
          key = bytesToUtf8(kf.bytes);
        } catch (e) {}
        if (
          key === "amps_ad_config" ||
          key === "gdt_ad_config" ||
          key === "interactive_splash_ad_config"
        ) {
          try {
            const obj = JSON.parse(bytesToUtf8(vf.bytes));
            if (key === "amps_ad_config") {
              for (const p of ["ios", "android"]) {
                if (obj[p] && typeof obj[p] === "object") {
                  obj[p].splashEnable = "0";
                  obj[p].feedEnable = "0";
                  obj[p].rewardEnable = "0";
                }
              }
            } else if (key === "gdt_ad_config") {
              for (const p of ["ios", "android"]) {
                if (obj[p] && typeof obj[p] === "object") {
                  obj[p].gdtSplashEnable = 0;
                }
              }
            } else if (key === "interactive_splash_ad_config") {
              for (const p of ["ios", "android"]) {
                if (obj[p] && typeof obj[p] === "object") {
                  obj[p].defaultEnabled = 0;
                }
              }
            }
            const newValBytes = utf8ToBytes(JSON.stringify(obj));
            const newEntry = concatBytes(
              entry.map((e) => (e.fnum === 2 ? encodeLenField(2, newValBytes) : e.raw))
            );
            out.push(encodeLenField(3, newEntry));
            changed = true;
            continue;
          } catch (e) {}
        }
      }
    }
    out.push(f.raw);
  }
  return changed ? concatBytes(out) : null;
}

function cleanIndexPage(buf) {
  const top = decodeFields(buf);
  let changed = false;
  const out = [];
  for (const f of top) {
    if (f.fnum === 3 && f.wtype === 2) {
      const inner = decodeFields(f.bytes);
      const kept = [];
      for (const sf of inner) {
        if (sf.fnum === 2 && sf.wtype === 2 && sf.bytes.length > 0) {
          try {
            const sec = decodeFields(sf.bytes);
            const hasBanner = sec.some((x) => x.fnum === 5 && x.wtype === 2);
            const hasFeed = sec.some((x) => x.fnum === 6 && x.wtype === 2);
            if (hasBanner || hasFeed) {
              changed = true;
              continue;
            }
          } catch (e) {}
        }
        kept.push(sf.raw);
      }
      if (changed) {
        out.push(encodeLenField(3, concatBytes(kept)));
        continue;
      }
    }
    out.push(f.raw);
  }
  return changed ? concatBytes(out) : null;
}

function cleanGameCenter(buf) {
  const top = decodeFields(buf);
  let changed = false;
  const out = [];
  for (const f of top) {
    if (f.fnum === 3 && f.wtype === 2) {
      try {
        const card = decodeFields(f.bytes);
        const typeField = card.find((x) => x.fnum === 1 && x.wtype === 0);
        const hasHotGames = card.some((x) => x.fnum === 9 && x.wtype === 2);
        if ((typeField && typeField.val === 11) || hasHotGames) {
          out.push(f.raw);
        } else {
          changed = true;
        }
        continue;
      } catch (e) {}
    }
    out.push(f.raw);
  }
  return changed ? concatBytes(out) : null;
}

if (typeof $response === "undefined") {
  handleCorsPreflight();
} else {
  const raw = $response.body;
  const url = ($request && $request.url) || "";
  if (!raw || !(raw instanceof Uint8Array) || raw.length === 0) {
    $done({});
  } else {
    let next = null;
    try {
      if (/\/GetIndexPopFlash(?:\?|$)/i.test(url)) {
        next = cleanPopFlash(raw);
      } else if (/\/GetCommonConfig(?:\?|$)/i.test(url)) {
        next = cleanCommonConfig(raw);
      } else if (/\/IndexPage(?:\?|$)/i.test(url)) {
        next = cleanIndexPage(raw);
      } else if (/\/GetGameCenterCardList(?:\?|$)/i.test(url)) {
        next = cleanGameCenter(raw);
      }
    } catch (e) {}
    $done(next ? { body: next } : {});
  }
}
