---
title: Shadowrocket（小火箭）使用教程：官方获取、订阅导入与分流要点
description: iOS 端常用代理客户端 Shadowrocket 的官方 App Store 入口、订阅添加步骤、全局路由选项与常见误区。
updated: '2026-12-20'
---

# Shadowrocket（小火箭）使用教程

- **官方获取**：[Apple App Store（Shadowrocket）](https://apps.apple.com/app/shadowrocket/id932747118)（需非国区账号购买）
- **支持平台**：iOS、iPadOS、Apple Silicon macOS
- **防伪提示**：认准官方开发者条目，切勿使用陌生人共享的 Apple ID 登录 iCloud。

## 基础使用步骤

1. 打开 Shadowrocket，点击右上角 `+` 号，类型选择 **Subscribe（订阅）**。
2. 将订阅链接填入 URL，填写备注后保存。
3. 下拉或点击订阅更新，节点列表刷新后选择一个低延迟、低倍率的节点。
4. 在首页将 **全局路由（Global Routing）** 设为 **配置（Config）**，而不是「代理（Proxy）」，避免国内 App 绕路变慢。
5. 打开顶部连接开关，首次开启需允许添加 VPN 配置。

## 常见问题

- **部分国内 App 提示网络异常**：检查是否误设为「代理（全局）」模式，切回「配置」并更新规则。
- **锁屏后断连**：可在设置中检查按需连接与省电模式状态。
