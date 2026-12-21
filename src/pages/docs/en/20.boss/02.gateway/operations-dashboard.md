---
title: Operations Dashboard
updated: '2026-12-21'
description: 'Drill into gateway usage by tenant, user, model, API key, application and tool: token spend, top-up income, subscribers and rankings.'
tags:
  - boss
  - gateway
---

# Operations Dashboard

The Operations Dashboard looks at the Model Gateway from a **business operations** angle: who consumes tokens, how much money came in, how many subscribers exist, and which tools and applications people use. Unlike the [Performance Dashboard](/boss/gateway/operations), which watches system health, this page watches usage and revenue.

![Operations Dashboard: time range at the top, six metric cards (total users, active users, total tokens, token spend, top-up income, subscribers) and the token trend chart below](/assets/screenshots/boss/gateway-operations-dashboard-01.webp)

## How to open it

Click **Model Gateway** in the top navigation, then **Operations Dashboard** under the **Model Gateway** group on the left.

## Time filters

The top bar offers presets **Today / Yesterday / Last 7 days / This month / Last month / This year** plus a **Custom months** start/end range. Without parameters it defaults to **Today** (hourly trend); switching to this month or custom months shows daily or monthly buckets.

- **Refresh**: reload the current range.
- **Reset filters**: return to the default range.

Drill-down pages keep a breadcrumb back to the Operations Dashboard.

## Metric cards

| Metric | Meaning |
| --- | --- |
| Token spend | Amount payable for tokens in the range; **subscription-covered usage is excluded** |
| Top-up income | Real top-ups; **manual administrator balance grants are excluded** |
| Subscribers | Tenants/users with an active subscription |
| Active users | Users who made calls in the range |
| Total tokens | Total tokens consumed, **including subscription usage** |
| Active / Total API keys | Keys used in the range vs. all keys |

:::info Missing data is not shown as zero
If aggregation for the selected range is not finished, the page says the data is not ready instead of displaying gaps as zero. Refresh later.
:::

## Trend charts

| Chart | What it shows |
| --- | --- |
| Token trend | Total token trend, switchable by tenant / model / user / API key / application |
| Top-up trend | Top-up income over time |
| Subscriber trend | Subscriber count over time |
| Tool Call trend | Tool call count over time, split by tool |

## Rankings and drill-downs

- **Top 10 tenants by usage**: ranked by tenant token spend;
- **Top 10 models by tokens**: ranked by total tokens;
- **User / API key / application rankings**: Top 10 by tokens or calls;
- **Tool call ranking**: ranked by call count with total calls, tool-bearing requests and calling users.

Click an entry to open its drill-down page (tenant / user / model / API key / application / tool) with usage trend and detail scope.

## Troubleshooting

| Symptom | Likely cause | What to do |
| --- | --- | --- |
| Custom months switch charts to daily/monthly | Presets Today/Yesterday/Last 7 days use hourly buckets; this month / last month / this year / custom months use day or month | Expected behavior |
| Token spend and top-up income do not match | Spend is payable amount excluding subscription usage; income is actual top-ups excluding manual grants | Different scopes; not directly subtractable |
| An application shows as "Unattributed" | Calls carry no recognizable application marker | Have callers send the application identifier |
| Page says operations data is not ready | Aggregation still running | Refresh later |

## Related

- [Performance Dashboard](/boss/gateway/operations)
- [Channel Dashboard](/boss/gateway/channel-dashboard)
- [Call Logs](/boss/gateway/audit)
- [Tenant Billing](/boss/gateway/billing-accounts)
