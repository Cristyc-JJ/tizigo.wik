---
title: Mihomo 内核介绍：与 Clash Verge Rev、FlClash 的关系
description: 官方 Mihomo（原 Clash.Meta）代理内核文档入口、支持平台、核心职责与常见图形客户端配合关系说明。
updated: '2026-12-20'
---

# Mihomo 内核与客户端的关系

<img src="/assets/clients/mihomo.png" alt="Mihomo 官方 Logo" width="44" height="44" style="border-radius:9px;border:1px solid #E9E6E0;padding:4px;background:#fff;" />

- **官方文档**：[wiki.metacubex.one](https://wiki.metacubex.one/)
- **官方仓库**：[GitHub - MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo)
- **类型**：底层代理内核（非普通图形客户端）

## 常见误解澄清

**Mihomo 本身没有图形窗口界面**。普通用户日常安装的 [Clash Verge Rev](/clients/clash-verge-rev.html)、[FlClash](/clients/flclash.html) 都是调用 Mihomo 内核来完成协议解析与规则分流的。如果遇到某项新协议不支持，往往只需要升级客户端内置的内核版本。

返回 [客户端中心](/clients/) · 对比：[Mihomo 与 sing-box 内核区别](/clients/cores.html)
