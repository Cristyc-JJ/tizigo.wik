---
title: Stash 使用教程：Apple 生态 Clash 规则兼容客户端
description: Stash 官方文档与 App Store 入口、适用场景、与 Shadowrocket 的区别以及基础配置要点。
updated: '2026-12-20'
---

# Stash 使用教程与官方入口

- **官方文档**：[stash.wiki](https://stash.wiki/)
- **官方获取**：[Apple App Store（Stash）](https://apps.apple.com/app/stash-rule-based-proxy/id1596063349)
- **支持平台**：iOS、iPadOS、macOS、tvOS

## 什么时候选择 Stash？

- 如果你电脑端已经在用 [Clash Verge Rev](/clients/clash-verge-rev.html)，希望手机和 Mac 复用同一套 Clash/YAML 规则语法与覆写逻辑，Stash 是非常顺手的选择。
- 如果只是简单导入订阅、追求轻量买断与最广泛教程，[Shadowrocket](/clients/shadowrocket.html) 往往门槛更低。

## 使用要点

1. 优先导入标准的 Clash/YAML 订阅配置。
2. 在「规则」页面确认直连与代理分流生效，避免全部流量走海外节点。
3. 进阶用户可通过 Override（覆写）统一管理 AI 工具的固定地区策略组。
