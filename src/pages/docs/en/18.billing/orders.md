---
title: Purchase Orders
updated: '2026-12-21'
description: 'Review every purchase order, payment status and line items, and retry unpaid or failed orders.'
tags:
  - billing
  - tenant
---

# Purchase Orders

**Purchase Orders** records every purchase action and answers "how far did each purchase get". Unlike [My Subscriptions](/billing/subscriptions) (long-term agreements), orders are the actual purchase records for each period.

![Purchase Orders list: time range, service and status filters above; columns for buyer account, order number, service, product, SKU, amount, status and paid time](/assets/screenshots/billing/orders-01.webp)

## How to open it

Billing Center → **Expenses** on the left → **Purchase Orders** (`/billing/tenants/:tenant/orders`).

## Filters and export

- Time ranges: **This month / Last month / Last 6 months / This year / Custom**;
- Filter by **service** and **status**, and search by order number;
- **Export** at the top right exports all matching records with current filters and sorting.

## Columns

| Column | Meaning |
| --- | --- |
| Buyer account | The account and tenant that placed the order |
| Order number | Unique order ID; click to open details |
| Service / Product / SKU name | Which service, product and specification was bought |
| Source | Order source (for example plan subscription, usage billing or manual creation) |
| Amount | Order amount |
| Status | Pending / payment processing / paid / failed |
| Paid at | Time the payment succeeded |

## Order statuses

| Status | Meaning |
| --- | --- |
| Payment processing | Charge request submitted, waiting for result |
| Paid | Payment succeeded and entitlement is active |
| Pending | Order created, waiting for payment or processing |
| Failed | Charge or fulfilment failed; see the reason |

### Order details and payment

1. Click an order number to open **Order details** with line items, amount, payment status and related transactions.
2. Pending or failed orders offer **Pay order / Retry payment**; the page warns that the order amount will be deducted from the current tenant wallet balance.
3. Failed orders show the failure reason in details; if retrying still fails, contact a platform administrator.

:::info Failed is a state, not a charge
Only **Paid** means money was deducted. Failed or pending orders do not activate entitlements.
:::

## Troubleshooting

| Symptom | Likely cause | What to do |
| --- | --- | --- |
| Pay button seems to do nothing | Insufficient available balance or order state changed | Refresh the order and ask an administrator to top up first |
| Order list is empty | No purchases in the selected range | Widen the time range or confirm the account is activated |
| Export is empty | Current filters match no records | Clear filters and export again |
| Payment failed | Insufficient balance, credentials or fulfilment error | Read the failure reason, retry, or contact an administrator |

## Related

- [My Subscriptions](/billing/subscriptions)
- [Bills](/billing/bills)
- [Transactions](/billing/transactions)
- [Home](/billing/account)
