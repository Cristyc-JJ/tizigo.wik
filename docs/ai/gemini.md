---
title: Gemini 网络问题排查：账号地区与出口 IP 不一致
description: 解决 Gemini 提示地区暂不支持、Google 全家桶域名分流不一致及多账号切换异常的网络排查要点。
updated: '2026-12-20'
---

# Gemini 网络问题排查指南

- **官方入口**：[gemini.google.com](https://gemini.google.com/)
- **服务商**：Google

## 核心排查要点

1. **同时检查 IP 与 Google 账号地区**：Gemini 不只看当前代理出口 IP，有时也受 Google 账号关联国家/地区设置影响。
2. **统一 Google 相关域名策略**：在客户端中让 `google.com`、`googleapis.com` 与 `gemini.google.com` 走同一策略组，避免跳转混乱。
3. **开发者调试 Google AI Studio**：如果终端脚本调用 Gemini API 超时，请检查终端是否设置了代理或启用了 [TUN 模式](/tutorials/system-proxy-vs-tun.html)。

返回 [AI 工具中心](/ai/)
