---
title: Bill Details
updated: '2026-12-21'
description: 'Review usage and charges per billing period, filter, export, and cross-check with call logs.'
tags:
  - billing
  - tenant
---

# Bill Details

**Bill Details** lists usage and charges by billing period — one of the two ledgers you check when reconciling. For every income and expense line, see [Transactions](/billing/transactions).

![Bills: time range, service and status filters above; columns for paying account, charge type, billing month, service, product, SKU, region, workspace, billing target, start/end time and amount](/assets/screenshots/billing/bills-01.webp)

## How to open it

Billing Center → **Expenses** on the left → **Bills** (`/billing/tenants/:tenant/usages`).

## Filters and export

- Time ranges: **This month / Last month / Last 6 months / This year / Custom**;
- Filter by **service** and **status**;
- **Export** at the top right downloads a CSV with current filters.

## Columns

| Column | Meaning |
| --- | --- |
| Paying account / charge type | Account charged and type (usage charge / subscription charge) |
| Billing month | Billing period this record belongs to |
| Service / product / SKU name | Where the charge comes from |
| Region / workspace | Region and workspace where usage occurred |
| Billing target | Resource or object identifier the charge is attributed to |
| Service start / end time | Usage time range covered by this bill line |
| Amount | Amount converted for the period |
| Status / paid at | Pending / paid / failed, and payment time |

## Bill details

Click a bill to see the charge breakdown, related orders and transactions. If you question a model call charge, check [Model Gateway → Call Logs](/boss/gateway/audit) by user and API key.

## Troubleshooting

| Symptom | Likely cause | What to do |
| --- | --- | --- |
| Bill list is empty | No billing records in the range | Widen the range or confirm the account is activated |
| Amount is tiny | Usage billing is exact; tiny amounts keep precision | Normal; verify with usage and unit price |
| Export is empty | Current filters match no records | Clear filters and export again |
| A charge is unclear | Comes from model calls or subscription usage | Cross-check related orders / call logs |

## Related

- [Transactions](/billing/transactions)
- [My Subscriptions](/billing/subscriptions)
- [Purchase Orders](/billing/orders)
- [Cost Analysis](/billing/cost-analysis)
