---
title: My Subscriptions
updated: '2026-12-21'
description: 'Review purchased subscriptions, open subscription details, and toggle auto-renewal; turning it off is not a refund.'
tags:
  - billing
  - tenant
---

# My Subscriptions

**My Subscriptions** answers "what have I bought and should it renew". It lists only the current tenant's subscriptions, not individual order lines; each purchase action lives in [Purchase Orders](/billing/orders).

![My Subscriptions list: columns for subscription, service, source resource, period amount, status, auto-renewal and paid through](/assets/screenshots/billing/subscriptions-01.webp)

## How to open it

Billing Center → **Expenses** on the left → **My Subscriptions** (`/billing/tenants/:tenant/subscriptions`).

## List columns

| Column | Meaning |
| --- | --- |
| Subscription | Subscription name; click to open details |
| Service | Billing service the subscription belongs to |
| Source resource | Resource or specification bound to this subscription |
| Period amount | Amount per subscription period |
| Status | Active / processing / renewal cancelled / ended, etc. |
| Auto-renew | Whether auto-renewal is on |
| Paid through | End of the paid period |

Search by name. When nothing has been purchased the page shows **No data**; make sure the account has activated financial services first.

## Subscription details

Click a subscription name to see:

- **Subscription terms**: period, amount and expiry;
- **Subscription items**: included SKUs, quantities and entitlements;
- **Period orders**: the order for each period of this subscription;
- **Source and processing info**: source channel and processing state.

## Turn off auto-renewal

1. Click **Cancel auto-renewal** in the subscription detail (or the same entry in the row menu).
2. The confirmation says: **After cancellation, future renewals stop; the paid period remains valid and accepted orders keep processing**.
3. After confirming, auto-renewal is off and the current paid period is unaffected. You can **Resume auto-renewal** from the detail when needed.

:::warning Turning off auto-renewal is not a refund
It only stops the next period's order; the paid period remains usable and money is not refunded automatically.
:::

## Troubleshooting

| Symptom | Likely cause | What to do |
| --- | --- | --- |
| List is empty | No subscription yet, or financial services not activated | Activate first, then purchase a service |
| Subscription shows active but feature is unavailable | Order still processing or resource not provisioned | Check the order status in [Purchase Orders](/billing/orders) |
| Cannot find where to renew | Auto-renewal is off | Open subscription details to handle it, or purchase again |
| Can I still use it after cancelling renewal? | The paid period is unaffected | Use it until expiry; it will not renew after |

## Related

- [Purchase Orders](/billing/orders)
- [Home](/billing/account)
- [Bills](/billing/bills)
