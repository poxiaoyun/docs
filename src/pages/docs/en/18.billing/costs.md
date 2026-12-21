---
title: Costs Overview & Analysis
updated: '2026-12-21'
description: 'Cost Overview shows this month spend, trends and forecast; Cost Analysis breaks spending down by dimension.'
tags:
  - billing
  - cost
---

# Costs Overview & Analysis

The cost pages do not list single charges; they **aggregate spending by time and dimension** to answer "why did this month cost more" and "which service, cluster or member drove it".

## Cost Overview

Path: Billing Center → **Costs** → **Cost Overview**.

### Top metrics

| Metric | Meaning |
| --- | --- |
| Month-to-date cost | Posted consumption so far this month |
| Same period last month | Last month's cost for the same date range |
| Projected month total | Forecast for the full month at the current pace |
| Last month total | Total spending of the previous full month |

### Charts and rankings

| Block | What it shows |
| --- | --- |
| Monthly cost trend | Toggle daily cost / cumulative cost; plots actual, last month same period, and forecast |
| Monthly cost distribution | Share by dimension with Top 10 share |
| Top 5 cost growth | Items with the largest growth amount and rate |

Switching **Daily / Cumulative** only changes the cumulative view, not the underlying data.

### Expense breakdown

Consumption is grouped by business service for the period. When there is no posted consumption, it shows "No expense breakdown" instead of faking zeros.

## Cost Analysis

Path: Billing Center → **Costs** → **Cost Analysis**.

1. Choose the **Statistics year**.
2. Choose a time range (last 3 months, this year, etc.).
3. Choose a dimension: **meter / cluster / workspace / tenant member**.
4. Read **composition trend** and **distribution**.

| Column / metric | Meaning |
| --- | --- |
| Spending | Cost of the dimension item in the range |
| Cumulative usage | Total metered quantity; tokens and other units are shown in readable units, and micro amounts keep precision instead of showing 0 |
| Share | Share of the dimension total |
| Subscription cost / Usage cost | Breakdown by charge type |

:::tip Why micro spending is not 0
Amounts that are small but positive keep their precision instead of rounding to 0. Cumulative usage and monetary amounts are displayed in separate columns so tokens are never mistaken for money.
:::

## Troubleshooting

| Symptom | Likely cause | What to do |
| --- | --- | --- |
| "No cost data" | No posted consumption this month yet | Wait for first billing entry, or check the range |
| "Unattributed" under member dimension | Records have no matching tenant member | Billing attribution issue; ask an administrator |
| Trend line turns dashed near the end | That part is a forecast | Trust the solid actual line |
| Analysis total differs from Bills | One aggregates by dimension, the other lists periods | Different lenses; expected |

## Related

- [Account Home](/billing/account)
- [Bills & Transactions](/billing/bills-transactions)
- [Overview & Tenant Accounts](/billing/admin)
