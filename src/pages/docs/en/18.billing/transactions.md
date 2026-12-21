---
title: Fund Flows
updated: '2026-12-21'
description: 'Summarize income, expense and net by month or day, and open each transaction detail.'
tags:
  - billing
  - tenant
---

# Fund Flows

**Fund Flows** records every income and expense line and answers "when did this money move, and for what business". For usage and charge lines, see [Bills](/billing/bills).

![Transactions: switch between monthly and daily summaries; income/expense trend above and a table of period, income, expense, net and generated time below](/assets/screenshots/billing/transactions-01.webp)

## How to open it

Billing Center → **Expenses** on the left → **Transactions** (`/billing/tenants/:tenant/transactions`).

## Reports and detail

Switch between **Monthly summary** and **Daily summary** at the top; pick a range (Last 3 months / Last 6 months / This year / Custom) at the top right, plus **Refresh** and **Export**.

| Block | What it shows |
| --- | --- |
| Income/expense trend | Income, expense and net movement over time in the selected range |
| Summary table | Month (or day), income, expense, net and generated time |

Below is the per-transaction table with transaction number, type, amount and time. Click a transaction to open **Transaction details** with amount, currency, time and related business records.

| Term | Meaning |
| --- | --- |
| Income | Records that increase the balance, such as top-ups |
| Expense | Records that decrease the balance, such as usage charges |
| Net | Income − expense |
| Transaction ID | Unique identifier of each balance movement, usable for reconciliation |

:::tip Reconciliation order when numbers do not match
1. Find the charge in **Transactions** and note the transaction ID and time;
2. Check the usage and charge for the same period in **Bills**;
3. For model calls, check per-call cost in **Call Logs** by API key.
:::

## Troubleshooting

| Symptom | Likely cause | What to do |
| --- | --- | --- |
| Transactions and balance do not look consistent | Pre-authorized holds or unposted items | Check freeze/release lines; available = account balance − holds |
| Some days have no daily numbers | Daily summaries generate asynchronously after the UTC day ends; today is pending | Read the "generated / pending" note on the page |
| Export is empty | Current filters match no records | Clear filters and export again |
| A charge is unclear | Comes from model calls or subscription usage | Cross-check related orders / call logs |

## Related

- [Bills](/billing/bills)
- [Purchase Orders](/billing/orders)
- [My Subscriptions](/billing/subscriptions)
- [Home](/billing/account)
