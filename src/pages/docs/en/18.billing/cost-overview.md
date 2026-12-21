---
title: Cost Overview
updated: '2026-12-21'
description: 'Month-to-date cost, forecast, trends, distribution and growth rankings split by service, region and workspace.'
tags:
  - billing
  - cost
---

# Cost Overview

Cost Overview **aggregates spending by time and dimension** to answer "why did this month cost more" and "which service, region or workspace drove it". It does not list single charges; for meter/member breakdown see [Cost Analysis](/billing/cost-analysis).

![Cost Overview: month-to-date and forecast cost cards above; cost trend, distribution and growth ranking below](/assets/screenshots/billing/cost-overview-01.webp)

## How to open it

Billing Center → **Costs** on the left → **Cost Overview** (`/billing/tenants/:tenant/costs/overview`).

## Top metrics

| Metric | Meaning |
| --- | --- |
| Month-to-date cost | Posted consumption so far this month; same period last month shown below |
| Projected month total | Forecast for the full month at the current pace; last month total shown below |

## Charts and rankings

| Block | What it shows |
| --- | --- |
| Month cost trend | Switch **Daily cost / Month-to-date cost**; shows actual, same period last month and forecast lines |
| Month cost distribution | Switch dimension **Service / Region / Workspace**; donut shows Top10 share and the list shows per-item amounts |
| Cost growth | Switch the same dimensions; lists month-to-date, same period last month, growth amount and growth rate |

Switching **Daily cost / Month-to-date cost** only changes the vertical accumulation, not the metric definition.

## Cost composition

Posted consumption is grouped by business service within the period; when there is no posted consumption it says "No cost composition" instead of faking zero.

## Troubleshooting

| Symptom | Likely cause | What to do |
| --- | --- | --- |
| No cost data | No posted consumption this month yet | Wait for the first billing entry or confirm the range |
| Trend line becomes dashed at the end | Forecast value, not actual spend | Trust the solid actual line |
| Distribution differs from Bills | One aggregates by dimension, the other lists by period | Different purposes; both are expected |
| Growth is negative | This month's spend is below the same period last month | Normal; the cost actually dropped |

## Related

- [Cost Analysis](/billing/cost-analysis)
- [Bills](/billing/bills)
- [Home](/billing/account)
