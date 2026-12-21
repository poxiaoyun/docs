---
title: Subscriptions & Orders
updated: '2026-12-21'
description: 'Review purchased subscriptions, toggle auto-renewal, and track every purchase order and its payment status.'
tags:
  - billing
  - tenant
---

# Subscriptions & Orders

This page handles two things: **what I already bought and whether to renew** (My Subscriptions), and **how far each purchase got** (Purchase Orders).

## My Subscriptions

Path: Billing Center → **Expenses** → **My Subscriptions**.

Each row is a subscription with these columns:

| Column | Meaning |
| --- | --- |
| Service | The billing service the subscription belongs to |
| Source resource | Resource or flavor this subscription is bound to |
| Period amount | Amount charged per subscription period |
| Status | Active / processing, etc. |
| Auto-renew | Whether auto-renewal is on |
| Paid through | End of the paid period |

### Subscription detail

Click a subscription name to see:

- **Subscription terms**: period, amount, expiry and other terms;
- **Subscription items**: included SKUs, quantities and entitlements;
- **Period orders**: the order for each period of this subscription;
- **Source and processing info**: source channel and processing status.

### Turning off auto-renewal

1. Click **Turn off auto-renewal** in the subscription detail (or from the row action).
2. The confirmation explains: **later renewals stop; the paid period remains valid, and orders already accepted keep processing**.
3. Confirm to turn it off. The current paid period is unaffected.

:::warning Turning off auto-renewal is not a refund
It only stops the next renewal order. The paid period stays usable and is not refunded automatically.
:::

## Purchase Orders

Path: Billing Center → **Expenses** → **Purchase Orders**.

This page records every purchase action. Filter by time range (this month / last month / last 6 months / this year / custom) and **export** all matching records at the top right.

| Order status | Meaning |
| --- | --- |
| Payment processing | Charge submitted, waiting for result |
| Paid | Payment succeeded and entitlement is active |
| Pending | Order created, waiting for payment or processing |
| Failed | Charge or fulfillment failed; reason available |

### Order detail and payment

1. Click an order number to open **Order Detail** with line items, amount, payment status and related transactions.
2. A pending order offers **Pay order**; the dialog states the amount will be deducted from the current tenant's wallet balance.
3. Failed orders show the failure reason. Tenant users can retry payment; if it still fails, contact a platform administrator.

:::info Failed is a status, not a charge
Only **Paid** means money was deducted. Pending or failed orders do not activate the corresponding entitlement.
:::

## Troubleshooting

| Symptom | Likely cause | What to do |
| --- | --- | --- |
| Pay button does nothing | Insufficient available balance or the order state changed | Refresh the order, ask an admin to top up |
| Subscription is active but feature unavailable | Order still processing or resource not provisioned | Check order status and fulfillment info |
| Cannot find a renewal entry | Auto-renewal is already off | Open subscription detail, or purchase again |
| Empty lists | No subscriptions or orders yet | Activate financial services, then purchase |

## Related

- [Account Home](/billing/account)
- [Bills & Transactions](/billing/bills-transactions)
- [Costs Overview & Analysis](/billing/costs)
