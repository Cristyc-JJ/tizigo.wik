---
title: Google AI Studio 使用与 API 连接指南：官方入口与终端代理
description: 面向开发者的 Google AI Studio 官方入口、地区要求说明，以及网页正常但终端调用 Gemini API 超时的排查方法。
updated: '2026-12-20'
---

# Google AI Studio 使用与 API 连接指南

<img src="/assets/ai/google-ai-studio.png" alt="Google AI Studio 官方 Logo" width="44" height="44" style="border-radius:9px;border:1px solid #E9E6E0;padding:4px;background:#fff;" />

- **官方网站**：[aistudio.google.com](https://aistudio.google.com/)
- **所属机构**：Google
- **Logo 来源**：Google 官方静态资源（核验于 2026-12-20）

## 网页能打开，为什么脚本调用 API 却超时？

这是开发者最常遇到的情况：浏览器的 HTTP 请求会跟随客户端的「系统代理」，但 **终端里的 Python / Node / curl 脚本默认不会自动读取系统代理**。

## 两种解决思路

1. **开启客户端 TUN 模式**：让系统级流量（含 CLI 与 IDE 插件）统一按规则分流，详见 [系统代理与 TUN 模式区别](/tutorials/system-proxy-vs-tun.html)。
2. **仅在当前终端临时设置环境变量**：把 `HTTP_PROXY` / `HTTPS_PROXY` 指向本地代理端口，适合不想开启虚拟网卡的开发环境。

返回 [AI 工具中心](/ai/) · 相关：[Gemini 网络问题](/ai/gemini.html)
