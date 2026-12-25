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

### 1. 京东去开屏广告

阻断京东 QUIC（UDP 443）强制降级走 HTTPS，精准拦截开屏广告下发接口（`functionId=start` 等）并屏蔽纯广告曝光监测域名。**使用前需在 Loon 开启 MitM 并信任证书，开启插件后清理京东本地缓存（或卸载重装）以清除已预缓存的开屏图。**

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

## Loon 推荐配置片段

```ini
[Remote Rule]
https://raw.githubusercontent.com/majiko1228/loon-rules/main/intranet.list, policy=DIRECT, tag=公司内网直连, enabled=true
https://raw.githubusercontent.com/majiko1228/loon-rules/main/apns.list, policy=美国手动策略, tag=Apple Push Notification Service, enabled=true
https://raw.githubusercontent.com/majiko1228/loon-rules/main/google-youtube.list, policy=美国手动策略, tag=Google & YouTube, enabled=true
https://raw.githubusercontent.com/majiko1228/loon-rules/main/apple.list, policy=DIRECT, tag=Apple, enabled=true

[Plugin]
https://raw.githubusercontent.com/majiko1228/loon-rules/main/plugins/jd-splash-adblock.plugin, enabled=true
https://raw.githubusercontent.com/majiko1228/loon-rules/main/plugins/xinyue-splash-adblock.plugin, enabled=true
```
