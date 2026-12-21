---
title: Overview & Tenant Accounts
updated: '2026-12-21'
description: 'The admin view in BOSS Billing Center: platform-wide spend and top-ups, tenant onboarding and account status groups.'
tags:
  - billing
  - admin
---

# Overview & Tenant Accounts

This is the operations side opened from **Billing Center** in the BOSS top navigation, available to platform administrators only. It looks at the whole platform's money: how much came in, which tenants spend, and which tenants are unopened or in arrears.

## Operations Overview

Path: BOSS → top **Billing Center** → **Operations Overview**.

Top metric cards:

| Metric | Meaning |
| --- | --- |
| Consumption spend | Total posted platform spend in the selected range |
| Cash top-ups | Real top-up income; **manual balance grants by administrators do not count** |
| Granted amount | Platform-granted credit |
| Total arrears | Sum of outstanding amounts across tenants in arrears |
| Active paying tenants | Opened tenants with paying activity in the period |

Charts below include:

- **Daily / monthly spend and top-up trends**, switching granularity with the selected range;
- **Top 10 tenants by spend / Top 10 tenants by top-up**;
- **Spend composition** by service, meter, region or tenant.

**Export CSV** and refresh are at the top right.

:::warning Accounts whose time zone is not UTC+08:00 are excluded from this total
The page warns how many accounts have a non-UTC+08:00 time zone and lists them. That is a scope note, not a loading failure.
:::

## Tenant Accounts

Path: BOSS → Billing Center → **Tenant Accounts**.

### Groups by status

The list defaults to **Opened**; switch status tabs:

| Status | Meaning |
| --- | --- |
| Opened | Financial services activated; can pay and receive normally |
| In arrears | Has unsettled outstanding amounts |
| Frozen | Account frozen; spending stopped |
| Unopened | Financial services not activated yet |
| All | Every tenant |

Search by name and page with cursor-based pagination (continue / previous).

### Opening an account

In the **Unopened** group click **Open account**, pick a tenant from the candidates and submit. Candidates only include unopened tenants; already opened tenants never appear.

### Tenant detail and top-ups

Click a tenant name to open that tenant's account view (same structure as the tenant-side Home). The admin version adds:

- **Top up**: enter an amount (at most two decimals, positive); success opens the transaction detail;
- Breadcrumbs back to Tenant Accounts;
- Access to the tenant's subscriptions, orders, bills, transactions and costs.

## Catalog & Pricing

The other group under the operations console is **Product Catalog → Catalog & Pricing**, which maintains products, SKUs, meters, price timelines and offers under each billing service. See [Catalog & Pricing](/billing/admin-catalog).

## Troubleshooting

| Symptom | Likely cause | What to do |
| --- | --- | --- |
| Time-zone warning on top of the overview | Some tenant accounts are not UTC+08:00 | Scope note; align account time zones if needed |
| Cash top-ups lower than total added | Manual balance grants are excluded | Check granted amount and the stated scope |
| Cannot find an unopened tenant | You are in the Opened group | Switch to Unopened |
| No top-up button in tenant detail | Not an administrator, or account not opened | Check permission; open the account first |

## Related

- [Catalog & Pricing](/billing/admin-catalog)
- [Billing Overview](/billing)
- [Account Home](/billing/account)
