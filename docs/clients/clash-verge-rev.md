---
title: Clash Verge Rev 使用教程：官方下载、订阅导入与模式设置
description: Clash Verge Rev（基于 Mihomo 内核）官方项目入口、支持平台、基础安装、订阅导入步骤与系统代理/TUN 模式说明。
updated: '2026-12-20'
---

# Clash Verge Rev 使用教程与官方入口

- **官方主页**：[clashverge.dev](https://www.clashverge.dev/)
- **官方仓库**：[GitHub - clash-verge-rev/clash-verge-rev](https://github.com/clash-verge-rev/clash-verge-rev)
- **底层内核**：Mihomo（原 Clash.Meta）
- **支持平台**：Windows、macOS、Linux

## 一、基础安装步骤

1. 打开官方 GitHub Releases 页面，选择与你系统架构匹配的安装包（如 Windows x64 或 macOS arm64）。
2. 安装后首次启动，若系统提示防火墙权限请求，允许其在本地回环网络中运行。
3. 不要在未核实来源的第三方下载站获取安装包。

## 二、导入订阅与启用分流

1. 复制服务商后台提供的 Clash / Mihomo 订阅链接。
2. 进入 Clash Verge Rev 的「订阅（Profiles）」页面，粘贴链接并点击导入。
3. 选中刚导入的配置文件使其生效，进入「代理（Proxies）」页面，确认模式为 **Rule（规则模式）**。
4. 在「设置」中开启 **System Proxy（系统代理）** 即可覆盖浏览器与大多数常规应用。

## 三、常见问题

- **无法更新订阅**：检查链接是否完整、当前网络是否拦截订阅域名，或尝试在代理开启状态下更新。
- **终端工具不走代理**：可按需开启 **TUN 模式**（Windows 通常需要管理员权限或安装服务模式），详见 [系统代理与 TUN 模式区别](/tutorials/system-proxy-vs-tun.html)。
