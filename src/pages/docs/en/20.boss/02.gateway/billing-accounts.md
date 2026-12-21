---
title: Tenant Billing
updated: '2026-12-21'
description: 'View tenant members, rate plan and balance by Billing organization, and assign a rate plan to a tenant.'
tags:
  - boss
  - gateway
---

# Tenant Billing

**Tenant Billing** shows gateway billing information by **Billing organization (tenant)**: which users belong to the tenant, which rate plan it currently uses, and its account balance. Rate plans and overage policy belong to the tenant; money stays with Billing.

![Tenant Billing list: columns for account, users, rate plan and balance, with Assign rate plan in the row menu](/assets/screenshots/boss/gateway-billing-accounts-01.webp)

## How to open it

Click **Model Gateway** in the top navigation, then **Tenant Billing** under the **Model Services** group on the left. The page note reads: **Shown by Billing organization. Rate plans and overage policy belong to tenants; funds remain managed by Billing.**

## Reading the list

| Column | Meaning |
| --- | --- |
| Account | Tenant name and avatar; click to view tenant info |
| Users | Member avatars and count; open to see the member list |
| Rate plan | Rate plan used by the tenant; shows the platform default price when no own plan is assigned |
| Balance | Current available balance (from the Billing Center; negative balances show in red) |

Search by account name. The row menu offers **Assign rate plan**.

## Assign a rate plan

Use **Assign rate plan** in the row menu, pick an available rate plan in the dialog and save. The rate plan decides which prices this tenant's calls use.

:::info When a tenant has no own rate plan
The rate plan column shows the platform default price. Clone a plan for this tenant under [Rate Plans](/boss/gateway/rate-plans), then come back to assign it.
:::

## Division of work with Billing Center and Subscriptions

| Action | Where |
| --- | --- |
| Open account, top up, refund, adjust | [Billing Center → Tenant Accounts](/billing/admin-tenants) |
| Tenant bills, transactions, costs | Tenant [Billing Center](/billing/account) |
| Change tenant rate plan | This page |
| Toggle overage charging for one subscription | [Subscriptions](/boss/gateway/billing-subscriptions) |
| Per-call cost details | [Call Logs](/boss/gateway/audit) |

## Troubleshooting

| Symptom | Likely cause | What to do |
| --- | --- | --- |
| A tenant is missing | The tenant has no Billing account yet or the list has not loaded | Open the account in [Billing Center → Tenant Accounts](/billing/admin-tenants) and refresh |
| Rate plan shows the platform default | No own plan assigned | Clone a plan in [Rate Plans](/boss/gateway/rate-plans) and assign it here |
| Balance shows a red negative number | Account is in arrears | Inspect and top up in [Tenant Accounts](/billing/admin-tenants) |
| Balance shows `-` | Balance data not loaded or no account yet | Refresh; open an account in the Billing Center if needed |

## Related

- [Rate Plans](/boss/gateway/rate-plans)
- [Plan Management](/boss/gateway/billing-plans)
- [Subscriptions](/boss/gateway/billing-subscriptions)
- [Billing Center → Tenant Accounts](/billing/admin-tenants)
