---
title: v2rayN 使用教程：Windows 多内核客户端入门
description: 开源客户端 v2rayN 的官方 GitHub 仓库、多内核支持说明（Xray-core / sing-box / Mihomo）、订阅导入与系统代理设置。
updated: '2026-12-20'
---

# v2rayN 使用教程与官方入口

- **官方仓库**：[GitHub - 2dust/v2rayN](https://github.com/2dust/v2rayN)
- **支持平台**：Windows、Linux、macOS
- **协议与内核**：支持 Xray-core、sing-box、Mihomo 等多内核调度。

## 入门步骤

1. 在 `2dust/v2rayN` Releases 页面下载适合自己系统的发行包并解压至**无中文/无空格**路径。
2. 打开软件，进入「订阅分组设置」，添加订阅 URL 并填写备注。
3. 执行「更新订阅」，节点列表加载后按回车或右键设为活动服务器。
4. 在底部任务栏图标右键选择「系统代理 → 自动配置系统代理」，路由模式选择「绕过大陆」。

## 常见问题

- **导入后无法上网**：先确认 Windows 系统时间是否准确（误差过大可能导致 TLS 握手失败）。
- **与 Clash 同时运行冲突**：切勿同时开启两个代理客户端的系统代理或 TUN 模式。
