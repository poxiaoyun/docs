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

## Two entry points and sidebars

| Surface | Top bar / entry | Left menu |
| --- | --- | --- |
| Tenant · Billing Center | Top bar **Billing Center**; or **Fund Management → Fund Account** in tenant settings | Home, Enterprise Organization, **Expenses** (My Subscriptions, Purchase Orders, Bills, Transactions), **Costs** (Cost Overview, Cost Analysis) |
| BOSS · Operations Console | Top navigation **Billing Center** in BOSS | **Operations Console** (Operations Overview, Tenant Accounts), **Product Catalog** (Catalog & Pricing) |

:::info Before activation only "Activate financial services" appears
Until a tenant activates financial services, entering the Billing Center only shows the **Activate financial services** entry; the full Home, Expenses and Costs menus appear after activation. **Enterprise Organization** jumps to tenant settings and is not a Billing Center page.
:::

## Before you start

- The tenant side needs an account able to enter the current tenant (tenant administrator or authorized member).
- The BOSS side needs a platform administrator account.
- For a tenant not yet activated, click **Activate financial services** on the Billing Center home first.

## Concepts

| Term | Plain explanation |
| --- | --- |
| Account | The tenant's fund account in the Billing Center; one ledger per tenant |
| Account balance | Posted balance, including temporarily frozen amounts |
| Available balance | Money usable right now: account balance − pre-authorized holds |
| Outstanding amount | Amount not yet settled |
| Top-up | Adds funds to the account; the tenant-side entry is disabled and only BOSS administrators can perform it |
| Subscription | Service entitlement purchased per period (for example a plan or specification bundle), optionally auto-renewed |
| Purchase order | One order created by each purchase action, with payment status and line items |
| Bill | Usage and charges collected by billing period |
| Transaction | Each income or expense line, summarized monthly or daily |
| Cost | Spending aggregated by time, service, region, workspace, member and other dimensions |

## Page map

| What you want | Where to go |
| --- | --- |
| Is the balance enough, how much did we spend this month | [Home](/billing/account) |
| What did I buy, which orders are unpaid or failed | [My Subscriptions](/billing/subscriptions) / [Purchase Orders](/billing/orders) |
| Why was I charged, every income and expense line | [Bills](/billing/bills) / [Transactions](/billing/transactions) |
| Cost trends, breakdown, per-dimension analysis | [Cost Overview](/billing/cost-overview) / [Cost Analysis](/billing/cost-analysis) |
| Platform-wide spend/top-ups, tenant activation, catalog pricing | [Operations Overview](/billing/admin) / [Tenant Accounts](/billing/admin-tenants) / [Catalog & Pricing](/billing/admin-catalog) |

## How it relates to Model Gateway billing

1. Model calls produce usage, and the Model Gateway calculates charges using **rate plans**.
2. When the caller has an active subscription, **plan credits** are deducted first; when credits run out or there is no subscription, the subscription's overage policy decides whether to charge the account balance.
3. Bills, orders and transactions all appear here; **Model Gateway → Tenant Billing** in BOSS keeps a per-tenant view of rate plans and balances.

## Related

- [Home](/billing/account)
- [My Subscriptions](/billing/subscriptions)
- [Purchase Orders](/billing/orders)
- [Bills](/billing/bills)
- [Transactions](/billing/transactions)
- [Cost Overview](/billing/cost-overview)
- [Cost Analysis](/billing/cost-analysis)
- [Operations Overview](/billing/admin)
- [Tenant Accounts](/billing/admin-tenants)
- [Catalog & Pricing](/billing/admin-catalog)
- [Model Gateway](/boss/gateway)
