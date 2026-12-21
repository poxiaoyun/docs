---
title: Billing Center
updated: '2026-12-21'
description: 'Understand the Billing Center: the tenant Billing Center and the BOSS operations console, and where accounts, subscriptions, orders, bills, transactions and costs live.'
tags:
  - billing
  - overview
---

# Billing Center

The Billing Center is the platform's standalone billing application (site path `/billing`). It gathers every money-related page in one place: tenants see their own account, subscriptions, orders, bills and costs; platform administrators see platform-wide spend, top-ups and catalog pricing.

After reading this page you will know when to use the tenant Billing Center and when to use the BOSS operations console, and what has to be enabled before first use.

:::tip Two surfaces, one ledger
The tenant side (Billing Center) and the BOSS side (Operations Console) read and write the same accounts and bills:

- **Tenant side** answers "where did my money go": balance, subscriptions, orders, bills, transactions, cost analysis.
- **BOSS side** answers "how does the platform collect money": operations overview, opening accounts and top-ups, products and pricing.

Balance changes you see here are the same ledger used by Model Gateway usage charges.
:::

## Two entry points

| Surface | Top bar / entry | Left menu |
| --- | --- | --- |
| Tenant · Billing Center | Top bar **Billing Center**; or **Fund Management → Fund Account** in tenant settings | Home, Expenses (My Subscriptions, Purchase Orders, Bills, Transactions), Costs (Cost Overview, Cost Analysis) |
| BOSS · Operations Console | Top navigation **Billing Center** in BOSS | Operations Console (Operations Overview, Tenant Accounts), Product Catalog (Catalog & Pricing) |

:::info Before an account is opened only "Activate financial services" is shown
If the tenant has not activated financial services, entering the Billing Center shows only **Activate financial services**. The full Home / Expenses / Costs menu appears after the account is opened.
:::

## Before you start

- Tenant side requires access to the tenant (tenant admin or an authorized member).
- BOSS side requires a platform administrator account.
- If the account is not opened yet, click **Activate financial services** on the Billing Center home.

## Key concepts

| Term | Plain meaning |
| --- | --- |
| Account | The tenant's fund account in the Billing Center; one account per tenant |
| Account balance | Posted balance, including temporarily frozen funds |
| Available balance | Money actually usable now: account balance − pre-authorized holds |
| Outstanding amount | Amount not yet settled |
| Top-up | Adding funds to the account; view-only on the tenant side, performed by BOSS administrators |
| Subscription | A recurring service entitlement (plan, bundle, etc.) that can auto-renew |
| Purchase order | One purchase action with payment status and line items |
| Bill | Usage and charges aggregated for a billing period |
| Transaction | Every income or expense line, summarizable monthly or daily |
| Cost | Spending aggregated by time, service, meter, cluster, member and other dimensions |

## Page map

| What you need | Where to go |
| --- | --- |
| Is there enough balance, how much was spent this month | [Account Home](/billing/account) |
| What did I buy, which orders are unpaid or failed | [Subscriptions & Orders](/billing/subscriptions-orders) |
| Why was this charged, every income/expense line | [Bills & Transactions](/billing/bills-transactions) |
| Cost trends, expense breakdown, per-dimension analysis | [Costs Overview & Analysis](/billing/costs) |
| Platform spend/top-ups, tenant onboarding, pricing | [Overview & Tenant Accounts](/billing/admin) / [Catalog & Pricing](/billing/admin-catalog) |

## Relationship to Model Gateway billing

1. Model calls generate usage; Model Gateway prices it using **Rate Plans**.
2. When the caller has an active subscription, **plan credits** are consumed first; when credits run out or there is no subscription, the subscription's overage policy decides whether the remainder is charged to the account balance.
3. Resulting bills, orders and transactions are all visible in the Billing Center. BOSS **Model Gateway → Tenant Billing** still keeps a per-user wallet view (top-up, adjust, refund, credit limit).

## Related

- [Account Home](/billing/account)
- [Subscriptions & Orders](/billing/subscriptions-orders)
- [Bills & Transactions](/billing/bills-transactions)
- [Costs Overview & Analysis](/billing/costs)
- [Overview & Tenant Accounts](/billing/admin)
- [Catalog & Pricing](/billing/admin-catalog)
- [Model Gateway](/boss/gateway)
