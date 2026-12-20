---
title: 梯子 DNS 问题排查：国内变慢、打不开域名与缓存清理
description: 排查代理客户端开启后出现的 DNS 解析异常、国内网站绕路变慢、域名解析超时等问题。
updated: '2026-12-20'
---

# 梯子 DNS 问题排查指南

## 常见 DNS 异常表现

- 访问国外网站时，直接按 IP 可通但域名打不开；
- 打开国内网站或银行 App 明显变慢、甚至显示海外 IP；
- 浏览器提示 `ERR_NAME_NOT_RESOLVED` 或 `DNS_PROBE_FINISHED_NXDOMAIN`。

## 排查与恢复步骤

1. **先确认处于规则模式（Rule）**：不要误开全局模式（Global）。
2. **恢复默认 DNS 配置**：如果你曾手动修改过复杂的 DoH/Fake-IP 参数，先切回客户端默认模板测试。
3. **关闭浏览器自带冲突的“安全 DNS”复测**：个别自定义 DoH 地址可能绕过客户端分流规则。
4. **清理浏览器与系统 DNS 缓存**：Windows 可在终端执行 `ipconfig /flushdns` 后重新打开浏览器测试。

返回 [故障排查中心](/troubleshooting/) · 原理科普：[DNS 与 IP 地址解析](/network/dns-and-ip.html)
