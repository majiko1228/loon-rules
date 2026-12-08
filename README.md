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

## Loon 推荐配置片段

```ini
[Remote Rule]
https://raw.githubusercontent.com/majiko1228/loon-rules/main/apns.list, policy=美国手动策略, tag=Apple Push Notification Service, enabled=true
https://raw.githubusercontent.com/majiko1228/loon-rules/main/google-youtube.list, policy=美国手动策略, tag=Google & YouTube, enabled=true
https://raw.githubusercontent.com/majiko1228/loon-rules/main/apple.list, policy=DIRECT, tag=Apple, enabled=true
```
