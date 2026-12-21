---
title: Tenant Accounts
updated: '2026-12-21'
description: 'List tenants by account status, open accounts for unopened tenants, and manage top-ups from a tenant account detail.'
tags:
  - billing
  - admin
---

# Tenant Accounts

**Tenant Accounts** lists settlement account status for every tenant on the platform. It is where platform administrators open accounts, top up tenants and inspect their bills.

![Tenant Accounts list: the top has the Open account button and status tabs (Opened / In arrears / Frozen / Unopened / All tenants); the table lists account, status, available balance, outstanding amount, total consumption, time zone and opened time](/assets/screenshots/billing/admin-tenants-01.webp)

## How to open it

BOSS → top **Billing Center** → **Operations Console** → **Tenant Accounts**.

## Status tabs

The list defaults to **Opened**; switch tabs as needed:

| Status | Meaning |
| --- | --- |
| Opened | Financial services activated and payments can proceed normally |
| In arrears | Account has unsettled outstanding amount |
| Frozen | Account frozen and cannot spend further |
| Unopened | Financial services not activated yet |
| All tenants | Every tenant |

Search by name, refresh, and use cursor pagination (next / previous).

## Open an account

Under **Unopened**, click **Open account** at the top right and pick a tenant from the candidates. Candidates include only unopened tenants; already opened tenants do not appear.

## Tenant detail and top-up

Click a tenant account name to open that tenant's account view (same layout as tenant Home) with administrator extras:

- **Top up**: enter an amount (at most two decimals, greater than zero); success jumps to the transaction detail;
- Breadcrumbs at the top return to the tenant account list;
- The same tenant menus (subscriptions, orders, bills, transactions, costs) are available.

## Troubleshooting

| Symptom | Likely cause | What to do |
| --- | --- | --- |
| Cannot find an unopened tenant | Currently on the "Opened" tab | Switch to "Unopened" |
| No Top up button in tenant detail | Current account lacks admin permission or the tenant is unopened | Check permission; open the account first |
| Balance is still 0 after opening | Opening only creates the wallet and ledger accounts | Top up from the tenant detail |
| List is empty | No tenant in this status | Switch to "All tenants" |

## Related

- [Operations Overview](/billing/admin)
- [Catalog & Pricing](/billing/admin-catalog)
- [Home](/billing/account)
