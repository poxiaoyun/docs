---
title: Operations Overview
updated: '2026-12-21'
description: 'The platform-wide dashboard in BOSS operations console: spend, top-ups, grants, active paying tenants, rankings and composition.'
tags:
  - billing
  - admin
---

# Operations Overview

**Operations Overview** is the first page of the operations console opened from **Billing Center** in the BOSS top navigation, available to platform administrators only. It shows platform-wide money: how much came in, which tenants spend, and which tenants are unopened or in arrears.

![Operations Overview: period selector and export at the top; five cards for spend, cash top-ups, granted amount, active paying tenants and total arrears, followed by daily spend/top-up trend and tenant ranking](/assets/screenshots/billing/admin-overview-01.webp)

## How to open it

BOSS → top **Billing Center** → **Operations Console** → **Operations Overview**.

## Period selector

Supports **This month / Last month / Last 3 months / This year / Custom**; **Refresh** and **Export** are at the top right.

## Metric cards

| Metric | Meaning |
| --- | --- |
| Spend | Total posted platform spend in range (refund amount shown below) |
| Cash top-ups | Real top-up income; **manual balance grants by administrators do not count** |
| Granted amount | Platform-granted credit |
| Active paying tenants | Opened tenants with paying activity in the range (opened count shown below) |
| Total arrears | Sum of outstanding amounts across tenants in arrears |

Each card also shows change vs. the previous period and metric details.

## Charts and rankings

- **Daily/monthly spend and top-up trend**: granularity follows the selected range; switch between spend and cash top-ups;
- **Tenant ranking Top 10**: switch between spend and top-up, showing each tenant's amount.

:::warning Accounts not on UTC+08:00 are excluded from this summary
A notice at the top lists how many accounts are not on UTC+08:00 and excluded; this is a definition note, not a load failure.
:::

## Troubleshooting

| Symptom | Likely cause | What to do |
| --- | --- | --- |
| Time-zone warning at the top | Some tenant accounts are not on UTC+08:00 | Definition note; align account time zones if a unified view is needed |
| Cash top-up income is below actual received | Manual balance grants do not count as top-up income | Check "Granted amount" or details; expected |
| Spend differs from Bills | Different period definition or time zone | Pick the same range and confirm account time zone |
| A tenant is missing | No spend or top-up in the range | Widen the range or search by name under Tenant Accounts |

## Related

- [Tenant Accounts](/billing/admin-tenants)
- [Catalog & Pricing](/billing/admin-catalog)
- [Billing Center Overview](/billing)
