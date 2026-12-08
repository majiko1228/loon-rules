# Loon 自定义分流规则

自用 Loon 远程分流规则仓库。

## 规则列表

### Apple Push (APNs)

用于控制 iPhone 苹果推送服务（APNs）分流，解决 Telegram 等海外应用后台不推送的问题。

- **Raw 链接**：
  ```text
  https://raw.githubusercontent.com/majiko1228/loon-rules/main/apns.list
  ```
- **jsDelivr 加速链接（备用）**：
  ```text
  https://cdn.jsdelivr.net/gh/majiko1228/loon-rules@main/apns.list
  ```

## Loon 使用方法

1. 打开 Loon → **配置** → **规则** → **远程规则** → `+`。
2. 粘贴上面的 Raw 链接，策略选择你的 `Apple Push` 策略组（建议选 `select` 或 `fallback`，包含 `DIRECT` 和稳定节点）。
3. 将该规则排序拖动到 `Apple` 综合规则和 `FINAL` 规则上方。
4. 如需让 APNs 走代理分流，请在 Loon → **配置** → **高级配置** → **路由系统服务** 中开启 **包含所有网络** 与 **包含 APNS**。
