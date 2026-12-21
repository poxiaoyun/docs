---
title: Tenant Billing
updated: '2026-12-21'
description: 'Manage gateway billing policy per tenant: rate plan assignment, overage switch, members and available balance.'
tags:
  - boss
  - gateway
---

# Tenant Billing

**Tenant Billing** is the gateway page that maintains billing policy **per tenant**: which rate plan a tenant uses, whether it may continue with overage charges after plan credits run out, who its members are, and its available balance.

This page does not move money: **opening accounts, top-ups and refunds live in the [Billing Center](/billing/admin)**; here you only manage billing policy and a balance overview.

:::tip Why per tenant rather than per person
Usage is billed to the tenant: a tenant is the billing organization, and its members share the tenant's rate plan and overage policy. Per-user usage, keys and costs are in [Call Logs](/boss/gateway/audit) and the [Operations Dashboard](/boss/gateway/operations-dashboard).
:::

## How to open it

Click **Model Gateway** in the top navigation, then **Tenant Billing** under the **Model Services** group on the left.

## Reading the list

| Column | Meaning |
| --- | --- |
| Tenant account | Tenant name and avatar; click to view members |
| Members | Member count; open to see member faces |
| Rate plan | Rate plan used by the tenant; falls back to the platform default when none is assigned |
| Available balance | Current available balance (from the Billing Center account) |

Search by tenant name. The row menu offers **Assign rate plan**.

:::info When a tenant has no own rate plan
The page says "This tenant does not have its own rate plan yet. Clone the platform plan to this tenant on the Rate Plans page first." Clone it in [Rate Plans](/boss/gateway/rate-plans) and come back.
:::

## Assigning a rate plan

Use **Assign rate plan** in the row menu, pick a rate plan in the dialog and save. The rate plan decides which prices this tenant's calls use.

## Overage policy

Each tenant has an **Overage charging** switch:

| Option | Meaning |
| --- | --- |
| Allow overage | The part beyond plan credits is charged to the account balance at the tenant rate |
| Reject when credits run out | Calls are rejected after plan credits are exhausted, even if the balance is positive |

The pre-request balance gate is a separate switch in **Gateway Configuration**; see [Gateway Configuration](/boss/gateway/config).

## How it differs from the Billing Center

| Action | Where |
| --- | --- |
| Open account, top up, refund, adjust | [Billing Center operations console](/billing/admin) |
| Tenant bills, transactions and costs | Tenant-side [Billing Center](/billing) |
| Change rate plan or overage policy | This page |
| Per-call cost details | [Call Logs](/boss/gateway/audit) |

## Troubleshooting

| Symptom | Likely cause | What to do |
| --- | --- | --- |
| A tenant is missing | Account not opened yet, or list not loaded | Open it in the [Billing Center](/billing/admin), then refresh |
| Rate plan shows the platform default | Tenant has no own plan assigned | Clone the platform plan to it and assign |
| Overage change has no effect | Balance gate switch in gateway config not set | Check [Gateway Configuration](/boss/gateway/config) |
| Available balance shows `-` | Account data not loaded or not opened | Refresh; open the account in the Billing Center if needed |

## Related

- [Rate Plans](/boss/gateway/rate-plans)
- [Plan Management](/boss/gateway/billing-plans)
- [Subscriptions](/boss/gateway/billing-subscriptions)
- [Billing Center operations console](/billing/admin)
