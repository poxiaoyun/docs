---
title: Authorize Rune Harness Sign-in
updated: '2026-12-21'
description: 'When the Rune Harness desktop app starts sign-in, authorize it in the browser with your current Rune account; page states and common prompts.'
---

# Authorize Rune Harness Sign-in

**Rune Harness** is Rune's desktop app. When you click sign in on the desktop, it opens the platform authorization page in your browser (`/auth/rune-harness`), where you confirm that the current Rune account authorizes the local Rune Harness desktop app.

## What the page shows

| State | Page content | What you can do |
| --- | --- | --- |
| Not signed in to the platform | Redirects to the sign-in page; returns here after sign-in | Complete [Sign in](/account/auth/login) |
| Signed in, valid request | Title **Authorize Rune Harness sign-in**, explaining that the current Rune account authorizes the local desktop app | Click **Authorize and open Rune Harness** |
| Authorized | Shows **Authorization complete** and **Open Rune Harness** | Click the link to return to the desktop app |
| Expired request | Says the sign-in request is invalid and to restart from Rune Harness | Start sign-in again in the desktop app |

## Steps

1. Click sign in in the Rune Harness desktop app; the browser opens this page.
2. Confirm the signed-in Rune account is the one you want to authorize.
3. Click **Authorize and open Rune Harness**.
4. Once **Authorization complete** appears, click **Open Rune Harness** to return.

:::warning Authorization covers this one request
The authorization page only handles the sign-in request initiated by Rune Harness. An expired request or a manually edited link fails immediately; start again from the desktop app.
:::

## Troubleshooting

| Symptom | Likely cause | What to do |
| --- | --- | --- |
| Lands on sign-in | The browser has no platform session | After signing in you return to the authorization page |
| "Sign-in request expired" | Timeout or link from an older attempt | Restart sign-in in Rune Harness |
| Clicking authorize does not reach desktop | Browser cannot launch the desktop app | Use the **Open Rune Harness** link on the page |

## Related

- [Sign In](/account/auth/login)
- [Roles and Permissions](/account/auth/roles)
- [Personal Settings](/account/iam)
