---
title: Home
updated: '2026-12-21'
description: 'The tenant Billing Center home: available balance, ledger metadata and yearly expense trends; BOSS administrators also see a top-up action.'
tags:
  - billing
  - tenant
---

# Home

The Home page answers two questions: **how much money is left** and **where this year's spending went**. It is the first page in the tenant Billing Center (`/billing/tenants/:tenant/accounts`).

![Home: the Billing Center navigation on the left; available balance and ledger metadata above, expense overview trend below](/assets/screenshots/billing/account-01.webp)

## How to open it

1. Click **Billing Center** in the console top bar; the first item **Home** is this page.
2. Or open **Fund Management → Fund Account** in tenant settings; it opens the same page full screen.
3. A BOSS administrator clicking a tenant under **Billing Center → Tenant Accounts** sees the same view with an extra **Top up** button and breadcrumbs back to the tenant list.

## Balance card

| Metric | Meaning |
| --- | --- |
| Available balance | Account balance − pre-authorized holds; the money usable right now (the formula is shown beside the card title) |
| Account balance | Posted balance, including frozen amounts |
| Outstanding amount | Amount not yet settled; an extra notice appears when there is arrears |
| Total consumption | Total spending up to now (follows the selected year/metrics) |
| Invoiceable amount | Amount that can currently be invoiced |

:::info Available balance can be lower than account balance
With pre-authorized holds, available balance is lower than account balance. Check available balance — not account balance — when judging whether a paid purchase can proceed.
:::

## Ledger metadata

To the right of the balance card, **Ledger metadata** shows the account currency, time zone, status and activation time. When the account is not activated or its time zone is not UTC+08:00, a notice appears at the top.

## Yearly trends

Both charts use the **statistics year** selector at the top right (current year by default):

- **Expense overview**: monthly spending and invoiceable amounts for the selected year;
- **Account overview trend**: income and expense movement for the selected year.

**Refresh** reloads balance and monthly summaries. When there is no data the charts show an empty state, not an error.

## Activate financial services

If the account is not activated, the page only shows the **Activate financial services** entry. Follow the on-page steps to open the account; menus and full data appear after activation.

## Top-up

- The **Remittance top-up** and **Go to invoicing** buttons on the tenant home are disabled placeholders; tenants cannot top up directly.
- Top-ups are done by a BOSS administrator clicking **Top up** on the tenant account page: enter an amount (at most two decimals, greater than zero) and confirm; success jumps to the **transaction detail**.

## Troubleshooting

| Symptom | Likely cause | What to do |
| --- | --- | --- |
| Only "Activate financial services" in the sidebar | The tenant is not activated | Activate it, or contact a platform administrator |
| Balance is positive but available balance is 0 | Funds are held by pre-authorization | Check freeze/release lines in Transactions |
| "Remittance top-up" cannot be clicked | Tenants cannot top up directly | Ask a platform administrator to top up in BOSS |
| Charts are empty | Selected year has no expense/income records | Switch year or confirm there has been consumption |

## Related

- [My Subscriptions](/billing/subscriptions)
- [Purchase Orders](/billing/orders)
- [Bills](/billing/bills)
- [Transactions](/billing/transactions)
- [Cost Overview](/billing/cost-overview)
- [Cost Analysis](/billing/cost-analysis)
