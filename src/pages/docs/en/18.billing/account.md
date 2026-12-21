---
title: Account Home
updated: '2026-12-21'
description: 'The tenant Billing Center home: balance composition and yearly spending trends; BOSS administrators can also top up here.'
tags:
  - billing
  - tenant
---

# Account Home

The Account Home answers two questions: **how much money is left** and **where this year's spending went**. It is the first page after entering the Billing Center (`/billing/tenants/:tenant/accounts`).

## How to open it

1. Click **Billing Center** in the console top bar; the first item **Home** is the Account Home.
2. Or open **Fund Management → Fund Account** in tenant settings; it opens the same page full screen.
3. A BOSS administrator clicking a tenant under **Billing Center → Tenant Accounts** sees the same view with an extra **Top up** button and breadcrumbs.

## Balance cards

| Card | Meaning |
| --- | --- |
| Account balance | Posted balance, including frozen amounts |
| Available balance | Account balance minus pre-authorized holds; the money usable right now |
| Outstanding amount | Amount not yet settled |
| Total consumption | Total spending up to now (follows the selected year/metrics) |

:::info Available balance can be lower than account balance
With pre-authorized holds, available balance is lower than account balance. Check available balance — not account balance — when judging whether a paid purchase can proceed.
:::

## Yearly trends

Two charts share the **Statistics year** selector at the top right (defaults to the current year):

| Chart | Meaning |
| --- | --- |
| Expense overview | Monthly spending bars for the selected year |
| Account overview trend | Balance/income/expense trend for the selected year |

**Refresh** reloads the balance and monthly summaries. When there is no data, charts show an empty state; that is not an error.

## Activating financial services

If the account has not been opened, the page shows only **Activate financial services**. Complete the onboarding flow to unlock the menu and full data.

## Top-ups

- The tenant side has **no top-up button** by default; top-ups are handled by platform administrators in BOSS.
- A BOSS administrator clicks **Top up** on the tenant account page, enters an amount (at most two decimals, must be positive) and confirms; success jumps to the transaction detail.

## Troubleshooting

| Symptom | Likely cause | What to do |
| --- | --- | --- |
| Only "Activate financial services" on the left | Tenant account not opened | Activate it, or contact a platform administrator |
| Balance is positive but available balance is 0 | Funds are on hold | Check freeze/release records in Transactions |
| Charts are empty | No expenses or transactions in the selected year | Switch years, or confirm there is spending |
| No top-up button | Tenant side does not support top-ups | Ask a platform administrator to top up in BOSS |

## Related

- [Bills & Transactions](/billing/bills-transactions)
- [Costs Overview & Analysis](/billing/costs)
- [Subscriptions & Orders](/billing/subscriptions-orders)
