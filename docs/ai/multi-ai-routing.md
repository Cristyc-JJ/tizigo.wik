---
title: 多种 AI 工具如何在客户端里合理配置分流？
description: 同时使用 ChatGPT、Gemini、Claude、Perplexity、Grok 与国产 DeepSeek 时，如何在 Clash Verge Rev / Stash / sing-box 中规划策略组。
updated: '2026-12-20'
---

# 多种 AI 工具的客户端分流配置思路

| 工具分类 | 代表平台 | 建议策略组 | 关键原则 |
|---|---|---|---|
| **国产直连型** | DeepSeek | `DIRECT`（直连） | 不绕路、不耗流量、响应更快 |
| **地区敏感型** | ChatGPT、Claude、Gemini、AI Studio | 独立 `AI` 固定地区组 | 固定单国家出口，减少自动切换触发风控 |
| **生态关联型** | Grok（`x.com`）、Copilot（微软） | 与主生态保持一致 | 避免登录域与业务域分流冲突 |

## 配置小技巧

- 把 `AI` 策略组设为「手动选择（Select）」而不是「自动测速（URLTest）」。
- 定期检查日志，确认没有误把国产办公或大模型平台送进海外节点。

返回 [AI 工具中心](/ai/)
