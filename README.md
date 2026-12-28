# Loon 自定义分流规则

自用 Loon 远程分流规则仓库。

## 规则列表

### 1. Apple Push (APNs)

用于控制 iPhone 苹果推送服务（APNs）分流，解决 Telegram 等海外应用后台不推送的问题。**请务必放在 `apple.list` 上方**。

- **Raw 链接**：
  ```text
  https://raw.githubusercontent.com/majiko1228/loon-rules/main/apns.list
  ```
- **jsDelivr 加速链接（备用）**：
  ```text
  https://cdn.jsdelivr.net/gh/majiko1228/loon-rules@main/apns.list
  ```

### 2. Google & YouTube（合并去重版）

合并本地自定义 Google / Gemini / YouTube / Antigravity / ChatGPT 规则与 `blackmatrix7` 的 `Google.list`、`YouTube.list`，共 892 条去重规则。

- **Raw 链接**：
  ```text
  https://raw.githubusercontent.com/majiko1228/loon-rules/main/google-youtube.list
  ```
- **jsDelivr 加速链接（备用）**：
  ```text
  https://cdn.jsdelivr.net/gh/majiko1228/loon-rules@main/google-youtube.list
  ```

### 3. Apple（App Store / Apple ID / iCloud / 基础服务）

覆盖 Apple ID、App Store、系统更新、iCloud 及苹果官方 IP 段。推荐策略设为 `DIRECT`（直连国内 CDN），并将 `apns.list` 和 `AI.lsr` 排在此规则上方。

- **Raw 链接**：
  ```text
  https://raw.githubusercontent.com/majiko1228/loon-rules/main/apple.list
  ```
- **jsDelivr 加速链接（备用）**：
  ```text
  https://cdn.jsdelivr.net/gh/majiko1228/loon-rules@main/apple.list
  ```

### 4. 公司内网直连（Intranet）

用于公司内网及内部服务域名直连（`bbroot.com`、`wondersgroup.com`、`kingtsoft.com` 等）。推荐策略设为 `DIRECT`，并放在 `[Remote Rule]` 顶部，避免落入漏网之鱼。

- **Raw 链接**：
  ```text
  https://raw.githubusercontent.com/majiko1228/loon-rules/main/intranet.list
  ```
- **jsDelivr 加速链接（备用）**：
  ```text
  https://cdn.jsdelivr.net/gh/majiko1228/loon-rules@main/intranet.list
  ```

## 插件列表

### 1. 京东去广告 v2

适配京东 App 15.9.50+ 新协议（响应体 base64 化）并兼容旧协议，阻断京东 QUIC（UDP 443）与广告追踪/诊断域名，通过脚本清洗开屏广告、首页/我的/订单/物流页推广楼层与弹窗。**使用前需在 Loon 开启 MitM 并信任证书，建议停用旧版可莉 `JD_remove_ads.lpx` 避免冲突，更新后彻底杀掉京东 App 重启生效。**

- **Raw 链接**：
  ```text
  https://raw.githubusercontent.com/majiko1228/loon-rules/main/plugins/jd-splash-adblock.plugin
  ```
- **jsDelivr 加速链接（备用）**：
  ```text
  https://cdn.jsdelivr.net/gh/majiko1228/loon-rules@main/plugins/jd-splash-adblock.plugin
  ```

### 2. 心悦俱乐部去开屏广告

阻断心悦俱乐部 QUIC 流量并屏蔽腾讯广告上报域名（`sdkreport.e.qq.com`），精准拦截开屏广告及预加载列表接口（`GetIndexPopFlash`）。**使用前需在 Loon 开启 MitM 并信任证书。**

- **Raw 链接**：
  ```text
  https://raw.githubusercontent.com/majiko1228/loon-rules/main/plugins/xinyue-splash-adblock.plugin
  ```
- **jsDelivr 加速链接（备用）**：
  ```text
  https://cdn.jsdelivr.net/gh/majiko1228/loon-rules@main/plugins/xinyue-splash-adblock.plugin
  ```

### 3. 肯德基去开屏广告

去除肯德基动态及静态 CDN 双通道开屏广告（移除 `bootStrapAd` 字段并拦截静态兜底配置），阻断 QUIC 与广告追踪埋点，并将 `kfc.com.cn` 直连加速。**使用前需在 Loon 开启 MitM 并信任证书。**

- **Raw 链接**：
  ```text
  https://raw.githubusercontent.com/majiko1228/loon-rules/main/plugins/kfc-splash-adblock.plugin
  ```
- **jsDelivr 加速链接（备用）**：
  ```text
  https://cdn.jsdelivr.net/gh/majiko1228/loon-rules@main/plugins/kfc-splash-adblock.plugin
  ```

### 4. 美团外卖去开屏广告

阻断美团外卖 Shark 私有长连通道及 QUIC，使其降级回标准 HTTP/HTTPS，并拦截开屏广告接口、首页推广弹窗、品牌 CPT 开屏素材预下载及广告上报。**使用前需在 Loon 开启 MitM 并信任证书。**

- **Raw 链接**：
  ```text
  https://raw.githubusercontent.com/majiko1228/loon-rules/main/plugins/meituan-waimai-splash-adblock.plugin
  ```
- **jsDelivr 加速链接（备用）**：
  ```text
  https://cdn.jsdelivr.net/gh/majiko1228/loon-rules@main/plugins/meituan-waimai-splash-adblock.plugin
  ```

### 5. Colg玩家社区去开屏广告

阻断 Colg 玩家社区 QUIC 与统计埋点并直连加速，精准移除启动弹窗广告（`data.ext_info`）、开屏启动图（`data.startup`）并关闭未成年人模式弹窗。**使用前需在 Loon 开启 MitM 并信任证书。**

- **Raw 链接**：
  ```text
  https://raw.githubusercontent.com/majiko1228/loon-rules/main/plugins/colg-splash-adblock.plugin
  ```
- **jsDelivr 加速链接（备用）**：
  ```text
  https://cdn.jsdelivr.net/gh/majiko1228/loon-rules@main/plugins/colg-splash-adblock.plugin
  ```

### 6. 京东精简 · 首页与我的

首页保留「首页」「秒送」与快捷入口，隐藏活动横幅、直播卡片和搜索热词。「我的」保留 PLUS 会员入口、优惠券、京豆、更多、收藏与订单，隐藏会员推广、钱包和服务卡片。两页均隐藏双列推荐。

插件内置直连限制和 JSON 重写，无需单独安装脚本。请在 Loon 开启重写和 MitM，并信任证书。若商品评价无法加载或网络重试过多，请停用本插件后重开京东。

[Raw 订阅](https://raw.githubusercontent.com/majiko1228/loon-rules/main/plugins/JD-Home-All.lpx) · [jsDelivr 备用](https://cdn.jsdelivr.net/gh/majiko1228/loon-rules@main/plugins/JD-Home-All.lpx)

### 7. 京东开屏补充

拦截京东 iPhone 客户端下载的 1125×2436 竖版促销素材，清理开屏接口的图片列表。可能同时隐藏相同规格的首页活动海报。已缓存的素材仍可能显示。

[Raw 订阅](https://raw.githubusercontent.com/majiko1228/loon-rules/main/plugins/JD-Splash-Guard.lpx) · [jsDelivr 备用](https://cdn.jsdelivr.net/gh/majiko1228/loon-rules@main/plugins/JD-Splash-Guard.lpx)

### 8. 中国联通 · 界面精简

精简开屏、首页、服务页和「我的」，默认保留流量余量提醒。支持手动签到和客服入口，不采集签到凭证。可在「我的 → 净化设置」调整选项，应用内保存的设置优先。使用前请在 Loon 开启脚本、重写和 MitM，并信任证书。

改编自 [Tag36 的 Surge 模块](https://github.com/Tag36/Surge/blob/main/unicom.sgmodule)，使用[固定版本的净化脚本](https://github.com/Tag36/Surge/blob/bbc20a457614aede09d283ae4569fd12eaafde83/unicom-ad-clean.js)。

[Raw 订阅](https://raw.githubusercontent.com/majiko1228/loon-rules/main/plugins/Unicom-Pure.lpx) · [jsDelivr 备用](https://cdn.jsdelivr.net/gh/majiko1228/loon-rules@main/plugins/Unicom-Pure.lpx)

### 旧版归档

[京东首页直连限制](plugins/legacy/JD-Home-Route.lpx) 与 [JD-Home-Lite.js](scripts/legacy/JD-Home-Lite.js) 是旧版配套文件。新安装请使用第 6 项一体版，避免同时启用两套规则。

**从本地版迁移**时，先停用同名本地插件，再将一个订阅链接添加到 Loon。Raw 和 jsDelivr 任选其一即可。

## Loon 推荐配置片段

```ini
[Remote Rule]
https://raw.githubusercontent.com/majiko1228/loon-rules/main/intranet.list, policy=DIRECT, tag=公司内网直连, enabled=true
https://raw.githubusercontent.com/majiko1228/loon-rules/main/apns.list, policy=美国手动策略, tag=Apple Push Notification Service, enabled=true
https://raw.githubusercontent.com/majiko1228/loon-rules/main/google-youtube.list, policy=美国手动策略, tag=Google & YouTube, enabled=true
https://raw.githubusercontent.com/majiko1228/loon-rules/main/apple.list, policy=DIRECT, tag=Apple, enabled=true

[Plugin]
https://raw.githubusercontent.com/majiko1228/loon-rules/main/plugins/JD-Home-All.lpx, enabled=true
https://raw.githubusercontent.com/majiko1228/loon-rules/main/plugins/Unicom-Pure.lpx, enabled=true
https://raw.githubusercontent.com/majiko1228/loon-rules/main/plugins/JD-Splash-Guard.lpx, enabled=true
https://raw.githubusercontent.com/majiko1228/loon-rules/main/plugins/jd-splash-adblock.plugin, enabled=true
https://raw.githubusercontent.com/majiko1228/loon-rules/main/plugins/xinyue-splash-adblock.plugin, enabled=true
https://raw.githubusercontent.com/majiko1228/loon-rules/main/plugins/kfc-splash-adblock.plugin, enabled=true
https://raw.githubusercontent.com/majiko1228/loon-rules/main/plugins/meituan-waimai-splash-adblock.plugin, enabled=true
https://raw.githubusercontent.com/majiko1228/loon-rules/main/plugins/colg-splash-adblock.plugin, enabled=true
```
