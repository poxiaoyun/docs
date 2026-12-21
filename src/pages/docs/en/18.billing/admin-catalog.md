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

:::tip Four layers first
- **Service**: boundary of a billing product line, such as cloud compute or model service.
- **Product**: a business product line under a service.
- **SKU**: a concrete sellable specification with technical attributes.
- **Meter & price rules**: decide how usage is metered and priced, under which conditions, during which time range.
:::

## Service list

- Built-in services carry a **Built-in** label and cannot be deleted;
- You can **create a service**, edit basic info, and review notification settings;
- Search by service name.

Click a service to open its catalog. Tabs include **Products & SKUs**, **Usage-based billing** (meters) and **Offers**, plus reusable **meter presets**.

## Products & SKUs

### Products

- **Create product**: enter product ID (immutable after creation), name and description.
- A product with SKUs cannot be deleted; delete SKUs first.
- Product cards summarize their SKU count.

### SKUs

- **Create SKU**: choose the owning product, enter SKU ID, display name, description and technical attributes (key-value map).
- After creation you can enter the pricing workspace to configure catalog price rules.
- A SKU still covered by active price rules cannot be deleted; expire those rules first.
- Filter by product and search by name, ID or attributes.

## Meters

A meter defines how usage is counted: metric identifier, raw unit, pricing source and allowed dimensions. Pricing source is one of:

| Source | Meaning |
| --- | --- |
| Rule-based | Platform computes the amount from price rules |
| Producer-reported | Uses the total amount reported by the producer |

Metric, unit and pricing source are immutable after creation. A meter with price rules cannot be deleted. You can quick-fill from **meter presets** when creating one; presets are input aids and are not bound to the meter.

## Price rule timeline

Prices are not edited in place: you add a new time-ranged record with start and end times while keeping old records for audit. The timeline view lays out a SKU's or meter's prices over time and supports price preview/evaluation.

## Offers

- An offer contains several items; all items must belong to the **same product**;
- Configure fixed quantity per period (monthly / yearly / custom 1–36 months) and a fixed recurring amount;
- Offers can be withdrawn and restored: withdrawing stops new subscriptions while existing subscriptions continue on agreed terms;
- Deleting an offer does not affect existing subscriptions.

## Business notifications (webhook)

Each service can configure a callback URL and credentials. Billing notifies the business service on **order paid** and **debt status change**; failed notifications can be inspected and retried from order detail.

## Troubleshooting

| Symptom | Likely cause | What to do |
| --- | --- | --- |
| Cannot delete product/SKU/meter | It still has SKUs or active price rules | Remove children or expire rules first |
| Cannot save an edited ID | IDs are immutable after creation | Create a new one and withdraw/delete the old one |
| Offer save fails | Items span multiple products | Pick items from one product only |
| Business service receives no notifications | Notification not configured, or URL/signature mismatch | Configure notification in service settings and verify the signature formula |

## Related

- [Overview & Tenant Accounts](/billing/admin)
- [Billing Overview](/billing)
- [Subscriptions & Orders](/billing/subscriptions-orders)
