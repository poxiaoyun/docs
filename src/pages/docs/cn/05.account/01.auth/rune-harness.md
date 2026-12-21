---
title: 授权 Rune Harness 登录
updated: '2026-12-21'
description: '桌面端 Rune Harness 发起登录时，在浏览器里用当前 Rune 账号完成授权的页面与常见提示。'
---

# 授权 Rune Harness 登录

**Rune Harness** 是 Rune 的桌面应用。当你在桌面端点登录时，它会把浏览器打开到平台的授权页（路径 `/auth/rune-harness`），由你在浏览器里确认「用当前 Rune 账号授权本机的 Rune Harness 桌面应用」。

## 页面会看到什么

| 状态 | 页面内容 | 你能做什么 |
| --- | --- | --- |
| 尚未登录平台 | 先跳到登录页；登录成功后回到授权页 | 按 [登录](/account/auth/login) 完成登录 |
| 已登录、请求有效 | 标题 **授权 Rune Harness 登录**，说明「使用当前 Rune 账号授权本机的 Rune Harness 桌面应用」 | 点 **授权并打开 Rune Harness** |
| 授权完成 | 显示 **已完成授权** 与 **打开 Rune Harness** 链接 | 点链接回到桌面应用 |
| 请求失效 | 提示「登录请求已失效，请从 Rune Harness 重新发起登录」 | 回到桌面应用重新点登录 |

## 授权步骤

1. 在 Rune Harness 桌面端点登录，浏览器打开本页。
2. 确认当前登录的是你要授权的 Rune 账号。
3. 点击 **授权并打开 Rune Harness**。
4. 页面显示 **已完成授权** 后，点 **打开 Rune Harness** 返回桌面应用。

:::warning 授权给本机的当前请求
授权页只处理从 Rune Harness 发起的那一次登录请求；请求过期或链接被手动改动会直接提示失效，需要从桌面端重新发起。
:::

## 常见问题

| 现象 | 可能原因 | 怎么办 |
| --- | --- | --- |
| 打开授权页被带到登录页 | 浏览器里还没登录平台 | 登录后会自动回到授权页 |
| 提示登录请求已失效 | 请求超时，或链接来自旧的一次登录 | 回到 Rune Harness 重新发起登录 |
| 点授权后桌面端没反应 | 浏览器无法唤起桌面应用 | 尝试手动复制并打开页面上的 **打开 Rune Harness** 链接 |

## 相关

- [登录](/account/auth/login)
- [角色与权限](/account/auth/roles)
- [个人设置](/account/iam)
