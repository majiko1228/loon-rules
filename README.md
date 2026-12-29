# Loon 分流规则与插件

[分流规则](rules/) · [应用插件](plugins/) · [配套脚本](scripts/) · [图标](icons/) · [旧版归档](archive/)

插件优先使用 **jsDelivr**，备用地址为 **GitHub Raw**。分流规则仍优先使用 Raw。同一项只订阅一个地址。

> **旧订阅迁移**　4 个 `.list` 文件已从根目录移到 `rules/`。例如把 `main/apns.list` 改为 `main/rules/apns.list`。使用 jsDelivr 时同样在文件名前加 `rules/`。现用插件和脚本地址不变。

## 分流规则

按下表顺序放入「远程规则」。若另有 Apple Intelligence 规则 `AI.lsr`，请与 APNs 一样排在 Apple 之前。

| 规则 | 用途 | 建议策略 | 订阅 |
| --- | --- | --- | --- |
| [公司内网](rules/intranet.list) | 内部服务域名，放在最前 | DIRECT | [Raw](https://raw.githubusercontent.com/majiko1228/loon-rules/main/rules/intranet.list) · [jsDelivr](https://cdn.jsdelivr.net/gh/majiko1228/loon-rules@main/rules/intranet.list) |
| [Apple 推送](rules/apns.list) | APNs 通知，优先于 Apple 通用规则 | 推送策略组 | [Raw](https://raw.githubusercontent.com/majiko1228/loon-rules/main/rules/apns.list) · [jsDelivr](https://cdn.jsdelivr.net/gh/majiko1228/loon-rules@main/rules/apns.list) |
| [Google 与 YouTube](rules/google-youtube.list) | 包括 Gemini、Antigravity 和 ChatGPT | 代理策略组 | [Raw](https://raw.githubusercontent.com/majiko1228/loon-rules/main/rules/google-youtube.list) · [jsDelivr](https://cdn.jsdelivr.net/gh/majiko1228/loon-rules@main/rules/google-youtube.list) |
| [Apple](rules/apple.list) | Apple ID、App Store、iCloud、系统更新及官方 IP 段 | DIRECT | [Raw](https://raw.githubusercontent.com/majiko1228/loon-rules/main/rules/apple.list) · [jsDelivr](https://cdn.jsdelivr.net/gh/majiko1228/loon-rules@main/rules/apple.list) |

Google 与 YouTube 规则合并了自定义条目和 [blackmatrix7](https://github.com/blackmatrix7/ios_rule_script) 的 `Google.list`、`YouTube.list`，已去重。

## 应用插件

本仓库的插件订阅跟随 `main` 分支，CDN 缓存可能稍晚刷新。插件图标由 Apple App Store 提供，单独加载。

在 Loon 开启重写和 MitM，安装并信任证书。使用脚本的插件还需开启脚本功能。若从本地版切换到订阅版，请先停用同名本地插件。更新后从后台划掉对应 App 再打开。

### 界面精简

| 插件 | 保留与隐藏的内容 | 订阅 |
| --- | --- | --- |
| [京东 · 首页与我的](plugins/JD-Home-All.lpx) | 首页保留「首页」「秒送」和快捷入口，隐藏横幅、直播及热词。「我的」保留 PLUS 入口、优惠券、京豆、更多、收藏和订单，隐藏会员推广、钱包及服务卡片。两页均隐藏双列推荐。 | [jsDelivr](https://cdn.jsdelivr.net/gh/majiko1228/loon-rules@main/plugins/JD-Home-All.lpx) · [Raw](https://raw.githubusercontent.com/majiko1228/loon-rules/main/plugins/JD-Home-All.lpx) |
| [淘宝 · 首页与我的](plugins/Taobao-Home.lpx) | 首页保留「闪购」「推荐」、搜索和快捷入口，清除两页搜索框轮播词，移除三栏活动、促销横幅与双列推荐；闪购隐藏「超抢手」「盒马」、悬浮免单、领红包条及商户流横幅广告；「我的淘宝」隐藏订单下方领券红包条和双列推荐。自动加载[配套脚本](scripts/taobao-home.js)。 | [jsDelivr](https://cdn.jsdelivr.net/gh/majiko1228/loon-rules@main/plugins/Taobao-Home.lpx) · [Raw](https://raw.githubusercontent.com/majiko1228/loon-rules/main/plugins/Taobao-Home.lpx) |
| [中国联通](plugins/Unicom-Pure.lpx) | 精简开屏、首页、服务页和「我的」。默认保留余量提醒、手动签到和客服入口，不采集签到凭证。在「我的 → 净化设置」保存的选项优先。 | [jsDelivr](https://cdn.jsdelivr.net/gh/majiko1228/loon-rules@main/plugins/Unicom-Pure.lpx) · [Raw](https://raw.githubusercontent.com/majiko1228/loon-rules/main/plugins/Unicom-Pure.lpx) |

- **京东**已内置直连限制和 JSON 重写，无需另装脚本。若商品评价无法加载或出现频繁重试，请停用此插件后重开京东。
- **淘宝**需同时开启 Loon 的重写、MitM 与脚本功能，会限制相关网关的专用连接。缓存或其他连接可能使部分模块仍然显示。若页面加载异常，请停用后重开淘宝。
- **中国联通**改编自 [Tag36 的 Surge 模块](https://github.com/Tag36/Surge/blob/main/unicom.sgmodule)，使用[固定版本的净化脚本](https://github.com/Tag36/Surge/blob/bbc20a457614aede09d283ae4569fd12eaafde83/unicom-ad-clean.js)。

### 开屏与推广拦截

| 插件 | 作用 | 订阅 |
| --- | --- | --- |
| [京东去广告 v2](plugins/jd-splash-adblock.plugin) | 兼容京东 15.9.50+ 和旧协议，过滤开屏、首页、我的、订单与物流推广。自动加载[配套脚本](scripts/jd-remove-ads-v2.js)。 | [jsDelivr](https://cdn.jsdelivr.net/gh/majiko1228/loon-rules@main/plugins/jd-splash-adblock.plugin) · [Raw](https://raw.githubusercontent.com/majiko1228/loon-rules/main/plugins/jd-splash-adblock.plugin) |
| [京东开屏补充](plugins/JD-Splash-Guard.lpx) | 清理开屏列表，拦截 1125×2436 竖版素材。可能影响同尺寸首页海报，已缓存图片仍可能显示。 | [jsDelivr](https://cdn.jsdelivr.net/gh/majiko1228/loon-rules@main/plugins/JD-Splash-Guard.lpx) · [Raw](https://raw.githubusercontent.com/majiko1228/loon-rules/main/plugins/JD-Splash-Guard.lpx) |
| [山姆会员商店 · 首页去弹窗](plugins/SamClub-Home.lpx) | 过滤需手动关闭的促销海报、会员升级推广和带弹窗标识的广告位。保留开屏、首页横幅和商品推荐。 | [jsDelivr](https://cdn.jsdelivr.net/gh/majiko1228/loon-rules@main/plugins/SamClub-Home.lpx) · [Raw](https://raw.githubusercontent.com/majiko1228/loon-rules/main/plugins/SamClub-Home.lpx) |
| [心悦俱乐部](plugins/xinyue-splash-adblock.plugin) | 去除开屏广告、首页弹窗、首页轮播/精选内容/俱乐部，精简游戏页仅保留搜索框和热门游戏，并修复活动页跨域预检登录问题。自动加载[配套脚本](scripts/xinyue-adblock.js)。 | [jsDelivr](https://cdn.jsdelivr.net/gh/majiko1228/loon-rules@main/plugins/xinyue-splash-adblock.plugin) · [Raw](https://raw.githubusercontent.com/majiko1228/loon-rules/main/plugins/xinyue-splash-adblock.plugin) |
| [肯德基](plugins/kfc-splash-adblock.plugin) | 拦截动态开屏和静态备用配置，直连 `kfc.com.cn`。 | [jsDelivr](https://cdn.jsdelivr.net/gh/majiko1228/loon-rules@main/plugins/kfc-splash-adblock.plugin) · [Raw](https://raw.githubusercontent.com/majiko1228/loon-rules/main/plugins/kfc-splash-adblock.plugin) |
| [美团外卖](plugins/meituan-waimai-splash-adblock.plugin) | 限制 Shark 长连接，拦截开屏预下载、首页弹窗和广告上报。 | [jsDelivr](https://cdn.jsdelivr.net/gh/majiko1228/loon-rules@main/plugins/meituan-waimai-splash-adblock.plugin) · [Raw](https://raw.githubusercontent.com/majiko1228/loon-rules/main/plugins/meituan-waimai-splash-adblock.plugin) |
| [Colg 玩家社区](plugins/colg-splash-adblock.plugin) | 移除启动图、广告弹窗、未成年人模式弹窗和统计上报。 | [jsDelivr](https://cdn.jsdelivr.net/gh/majiko1228/loon-rules@main/plugins/colg-splash-adblock.plugin) · [Raw](https://raw.githubusercontent.com/majiko1228/loon-rules/main/plugins/colg-splash-adblock.plugin) |

京东去广告 v2 建议停用旧版可莉 `JD_remove_ads.lpx` 后再启用。若偶尔仍出现开屏广告，可加装「京东开屏补充」。

## 配置示例

<details>
<summary>展开 Loon 的远程规则和插件配置</summary>

只复制需要的条目到已有配置段中，并把「美国手动策略」替换为自己的策略组。已有订阅请直接修改地址，避免重复添加。

```ini
[Remote Rule]
https://raw.githubusercontent.com/majiko1228/loon-rules/main/rules/intranet.list, policy=DIRECT, tag=公司内网直连, enabled=true
https://raw.githubusercontent.com/majiko1228/loon-rules/main/rules/apns.list, policy=美国手动策略, tag=Apple Push Notification Service, enabled=true
https://raw.githubusercontent.com/majiko1228/loon-rules/main/rules/google-youtube.list, policy=美国手动策略, tag=Google & YouTube, enabled=true
https://raw.githubusercontent.com/majiko1228/loon-rules/main/rules/apple.list, policy=DIRECT, tag=Apple, enabled=true

[Plugin]
https://cdn.jsdelivr.net/gh/majiko1228/loon-rules@main/plugins/Taobao-Home.lpx, enabled=false
https://cdn.jsdelivr.net/gh/majiko1228/loon-rules@main/plugins/SamClub-Home.lpx, enabled=true
https://cdn.jsdelivr.net/gh/majiko1228/loon-rules@main/plugins/JD-Home-All.lpx, enabled=true
https://cdn.jsdelivr.net/gh/majiko1228/loon-rules@main/plugins/Unicom-Pure.lpx, enabled=true
https://cdn.jsdelivr.net/gh/majiko1228/loon-rules@main/plugins/JD-Splash-Guard.lpx, enabled=true
https://cdn.jsdelivr.net/gh/majiko1228/loon-rules@main/plugins/jd-splash-adblock.plugin, enabled=true
https://cdn.jsdelivr.net/gh/majiko1228/loon-rules@main/plugins/xinyue-splash-adblock.plugin, enabled=true
https://cdn.jsdelivr.net/gh/majiko1228/loon-rules@main/plugins/kfc-splash-adblock.plugin, enabled=true
https://cdn.jsdelivr.net/gh/majiko1228/loon-rules@main/plugins/meituan-waimai-splash-adblock.plugin, enabled=true
https://cdn.jsdelivr.net/gh/majiko1228/loon-rules@main/plugins/colg-splash-adblock.plugin, enabled=true
```

</details>

## 旧版归档

[京东首页直连限制](archive/jd/JD-Home-Route.lpx) 和 [JD-Home-Lite.js](archive/jd/JD-Home-Lite.js) 是旧版配套文件。新安装请使用[京东 · 首页与我的](plugins/JD-Home-All.lpx)，避免同时启用两套规则。
