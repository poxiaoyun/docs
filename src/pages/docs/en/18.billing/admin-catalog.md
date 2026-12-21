---
title: Catalog & Pricing
updated: '2026-12-21'
description: 'Maintain products, SKUs, meters, price timelines and offers under billing services, plus business notification webhooks.'
tags:
  - billing
  - admin
---

# Catalog & Pricing

Catalog & Pricing sits under **Product Catalog → Catalog & Pricing** in the BOSS Billing Center. It maintains **what the platform sells and how to price it**. Boundaries follow **services**: a service owns products, SKUs, meters, offers and price-rule timelines.

![Catalog & Pricing: description and Create billing product button above; service list (name, description, catalog scale, webhook) and meter template entry below](/assets/screenshots/billing/catalog-01.png)

:::tip Four layers first
- **Service**: boundary of a billing product line, such as cloud compute or model service.
- **Product**: a business product line under a service.
- **SKU**: a concrete sellable specification with technical attributes.
- **Meter & price rules**: decide how usage is metered and priced, under which conditions, during which time range.
:::

## Service list

- Built-in services carry a **Built-in** label and cannot be deleted;
- You can **create a billing product** (new service), edit basic info, and review notification settings;
- Search by service name; the top of the page also has **Service list** and **Meter templates** tabs.

Click a service to open its catalog. Tabs include **Products & SKUs**, **Usage-based billing** (meters) and **Offers**, plus reusable **meter presets**.

## Products & SKUs

### Products

- **Create product**: fill in product ID (immutable after creation), name and description.
- Deletion is rejected while SKUs still belong to the product; delete SKUs first.
- Each product card summarizes its SKU count.

### SKUs

- **Create SKU**: pick the owning product, fill SKU ID, display name and description, and maintain technical attributes (key-value map).
- After creation you can open the pricing workbench for its list-price rules.
- A SKU still covered by an active price rule cannot be deleted; expire the rule first.
- Filter by product and search SKU name/ID/attributes.

## Meters

A meter defines "how usage is metered": Metric identifier, raw unit, pricing source and allowed dimensions. Two pricing sources exist:

| Source | Meaning |
| --- | --- |
| Rule pricing | Platform computes the amount from price rules |
| Reported by service | Uses the amount in the usage report directly |

Metric, unit and pricing source are immutable after creation; a meter with price rules cannot be deleted. **Meter presets** only help fill the form and are not bound to created meters.

## Price rule timeline

Prices are not edited in place; each change adds a new interval with explicit effective and expiry times so old records remain traceable. The timeline view spreads a SKU's or meter's prices over time and supports preview/evaluation.

## Offers

- An offer contains multiple items, all of which must belong to the **same product**;
- Configure fixed-period quantity (monthly / yearly / custom 1–36 months) and fixed per-period amount;
- Supports publish / withdraw: withdrawing stops new subscriptions while existing subscriptions continue under original terms;
- Deleting an offer does not affect existing subscriptions.

## Business notifications (Webhook)

Each service can configure a notification endpoint and auth credentials. Billing calls the receiving service on **order payment** and **arrears status change**; failed notifications show retry state in order details and can be resent.

## Troubleshooting

| Symptom | Likely cause | What to do |
| --- | --- | --- |
| Cannot delete product/SKU/meter | SKUs or active price rules still exist | Delete lower levels or expire rules first |
| ID cannot be changed after creation | IDs are immutable | Create a new one and withdraw/delete the old |
| Offer fails to save | Items span different products | Pick SKUs under one product only |
| Business service receives no notification | Notification not configured, or endpoint/signature wrong | Configure notification in service settings and verify the signature formula |

## Related

- [Operations Overview](/billing/admin)
- [Tenant Accounts](/billing/admin-tenants)
- [Billing Center Overview](/billing)
- [My Subscriptions](/billing/subscriptions)
