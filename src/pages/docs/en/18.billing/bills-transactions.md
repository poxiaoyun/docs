---
title: Bills & Transactions
updated: '2026-12-21'
description: 'Two ledgers for reconciliation: Bills shows usage and charges per period; Transactions shows every income and expense line.'
tags:
  - billing
  - tenant
---

# Bills & Transactions

Two pages you open most when reconciling: **Bills** lists usage and charges by billing period, while **Transactions** records every income and expense over time.

## Bills

Path: Billing Center → **Expenses** → **Bills**.

### List columns

| Column | Meaning |
| --- | --- |
| Billing month / period | Billing period this record belongs to |
| Service / product / SKU | Where the charge comes from |
| Usage | Metered quantity and unit for the period |
| Charge | Amount converted for the period |
| Bill status | Pending / paid / failed, etc. |

Use **Export** at the top right to export with the current filters, and adjust time range or search as needed.

### Bill detail

Click a bill to see the charge breakdown, related order and transaction. If a model call charge looks wrong, cross-check it in [Model Gateway → Call Logs](/boss/gateway/audit) by user and API key.

## Transactions

Path: Billing Center → **Expenses** → **Transactions**.

### Summary and lines

Switch between **Monthly summary** and **Daily summary** at the top to see income, expense and net amount for the range; **Export** is at the top right. Below is the transaction table with transaction ID, type, amount, time and related info.

| Term | Meaning |
| --- | --- |
| Income | Top-ups and other entries that increase the balance |
| Expense | Usage charges and other entries that decrease the balance |
| Net | Income − expense |
| Transaction ID | Unique identifier of a fund movement for reconciliation |

Click a transaction to open **Transaction Detail** with amount, currency, time and related records.

:::tip Check in this order when numbers do not match
1. Find the charge in **Transactions** and note its ID and time.
2. Look up the same period in **Bills** for usage and charge.
3. For model calls, check per-request fees in **Call Logs** by API key.
:::

## Troubleshooting

| Symptom | Likely cause | What to do |
| --- | --- | --- |
| Empty bill list | No billing records in the selected range | Widen the range or confirm account activation |
| Transactions and balance seem off | Pre-authorized holds or unsettled entries | Check freeze/release lines; available = balance − holds |
| Export is empty | Filters matched no records | Clear filters and export again |
| A charge is unclear | Comes from model usage or subscription usage | Cross-check the related order or call logs |

## Related

- [Account Home](/billing/account)
- [Subscriptions & Orders](/billing/subscriptions-orders)
- [Costs Overview & Analysis](/billing/costs)
