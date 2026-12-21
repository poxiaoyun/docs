---
title: Catalog & Pricing
updated: '2026-12-21'
description: 'Walk through services, products, SKUs, meters, price timelines, price evaluation, offers, meter templates and webhook notifications in Catalog & Pricing.'
tags:
  - billing
  - admin
---

# Catalog & Pricing

Catalog & Pricing answers two questions: **what the platform sells** (services, products, SKUs, offers) and **how usage is charged** (meters and price-rule timelines). Open it from the docs top bar **Billing** → **Product Catalog → Catalog & Pricing**; in the product UI it is the **Catalog & Pricing** page of the BOSS Billing Center.

After reading this page you can create a billing service, add SKUs under a product, configure a price timeline for a SKU or meter, evaluate a price, assemble and withdraw offers, and wire up webhook notifications for a business service.

![Catalog & Pricing service list: description and Create billing product at the top; the table lists name, description, catalog scale and webhook status](/assets/screenshots/billing/catalog-01.webp)

:::tip Remember the hierarchy first
```
Service
  ├── Product ── SKU ── price rules (list price, valid over time)
  ├── Meter ── price rules (usage pricing; or the service reports the amount)
  └── Offer ── items (SKUs of one product + quantity + cycle)
```
- **Service**: boundary of one billing product line (for example Rune AI Platform or AIRouter).
- **Product**: a business product line under a service (for example compute instances, public network traffic).
- **SKU**: a concrete sellable specification with technical attributes.
- **Meter**: a usage metering contract: what is metered, in which unit, and who calculates the amount.
- **Offer**: a sellable bundle of SKUs with a fixed cycle and fixed amount.
:::

## Entry and page layout

Open **Billing** in the top bar, then **Product Catalog → Catalog & Pricing**.

The catalog home has two tabs:

| Tab | Purpose |
| --- | --- |
| Service list | Manage billing services; click a service name to open its catalog |
| Meter templates | Maintain reusable meter templates (cross-service, only used to prefill the creation form) |

Inside a service there are four tabs: **Products & SKUs**, **Usage-based billing** (meters), **Offers** and **Preferences** (settings). The number on each tab is the current item count in that service.

## Services

Each row in the service list is one billing service:

| Column | Meaning |
| --- | --- |
| Product name | Display name and ID (for example `AI Platform (Rune)` / `cloud`); built-in services carry a **Built-in** label and cannot be deleted |
| Description | One sentence about covered resources and billing modes |
| Catalog scale | Existing product and meter counts (`x products · y meters`) |
| Webhook | Whether business notifications are configured |
| Actions | Row menu to delete the service |

### Create a billing service

1. Click **Create billing product** at the top right.
2. Fill in the dialog:

   | Field | Meaning |
   | --- | --- |
   | Product ID | Stable code used in APIs and URLs, for example `cloud`; letters, digits, dots, underscores and hyphens only; **immutable after creation** |
   | Name | Display name, for example `AI Platform (Rune)` |
   | Description | Optional purpose and scope |

3. Click **Save**. You land on the new service's **Products & SKUs** tab to add products and SKUs.

![Create billing product dialog: product ID, name and description](/assets/screenshots/billing/catalog-service-create-01.webp)

The product ID maps to the page URL and the `service` field in usage reports, so align it with the reporting side first; a wrong ID means creating a new service and migrating.

### Delete a service

Deletion is rejected while the service still has products, SKUs, meters, offers or other related resources; clean those up first. Built-in services cannot be deleted.

## Products & SKUs

The **Products & SKUs** tab renders one card per product: the card header holds the product name and description (row menu to edit or delete), and its table lists the SKUs under that product.

The toolbar searches by product / SKU name, ID or attributes, filters by product, and summarizes the visible count as `x products · y SKUs`.

### Products

| Action | Meaning |
| --- | --- |
| Create product | Fill in product ID, name and description; the ID is globally unique (same character rules) and immutable |
| Edit product | Only display name and description can change; ID and owning service are fixed |
| Delete product | Blocked while SKUs exist; the dialog explains why and asks you to delete SKUs first |

![Create product dialog: owning service is fixed; enter Product ID, name and description](/assets/screenshots/billing/catalog-product-create-01.webp)

### SKUs

| Column | Meaning |
| --- | --- |
| SKU name / ID | Display name and unique ID; click to open the SKU detail (price timeline) |
| Description | Specification notes such as hardware and network details |
| Technical attributes | Key-value attributes used for filtering, order display and downstream fulfilment |
| Realtime price | Summary of currently active price rules; shows `-` when none is active |
| Actions | Edit / delete |

**Create a SKU**:

1. Click **Create SKU** at the top right of the tab (disabled while there are no products).
2. Fill in:

   | Field | Meaning |
   | --- | --- |
   | Owning product | Required |
   | SKU ID | For example `gpu-h200-8x-monthly`; letters, digits, dots, underscores and hyphens only; immutable |
   | SKU display name | For example `H200 8-card monthly cluster` |
   | Specification notes | Optional, for example hardware and network details |
   | Technical attributes | Click **Add attribute** to add key → value rows; duplicate keys are rejected; values with quantities are validated as quantities (for example `80Gi`, `16`, `10M`) |

3. Optionally check **Go to the pricing workbench after creation** to open the SKU detail immediately; otherwise the list refreshes in place.
4. Click **Create SKU**.

![Products & SKUs: each product card lists its SKUs with name/ID, description, attributes and realtime price](/assets/screenshots/billing/catalog-products-01.webp)

- Editing a SKU only changes display name, description and attributes; SKU ID and owning product are fixed.
- A SKU still covered by an **active** price rule cannot be deleted; delete the rule or let it expire in the timeline first.

## Usage-based billing (Meters)

The **Usage-based billing** tab lists meters for the current service. A meter is a metering contract uniquely identified by `metric` within the service. **Metric, raw unit and pricing source are immutable after creation**; only display name, description and the dimension set can be updated.

| Column | Meaning |
| --- | --- |
| Meter / Metric | Display name, ID and metric code (for example `Accelerator time` / `accelerator.allocated`) |
| Rules | Number of price rules of this meter |
| Unit | Reporting raw unit, for example `core_second`, `byte_second` or `token` |
| Pricing source | **Rule pricing** (platform calculates the amount) or **Reported by service** (uses the amount from the usage report) |
| Declared dimensions | Dimension keys allowed in reports, for example `mode`, `model`, `type`, `vendor` |
| Realtime price | Unit price summary from active rules (for example `¥1.20 / card-hour`); unpriced meters show a placeholder such as `undefined / GiB` |
| Actions | Edit / delete |

![Meters list: meter, rule count, unit, pricing source, declared dimensions and realtime price](/assets/screenshots/billing/catalog-meters-01.webp)

### Create a meter

Click **Create meter**. The dialog can prefill from a **meter template** (optional; templates are only helpers and are not bound to new meters). Fields:

| Field | Meaning |
| --- | --- |
| Display name | For example `GPU memory time` |
| Metric identifier | Metering code used by reports, for example `gpu.vram` or `storage.byte_seconds`; unique per service and **must match the reporting code exactly** |
| Raw unit (Unit) | For example `core_second`, `byte_second`, `byte` or `token` |
| Pricing source | **Rule pricing**: the platform computes amounts from price rules below; **Reported by service**: use the total amount in the usage report directly |
| Business description | Explain collection scope, accumulation and reporting responsibility |
| Allowed dimensions | Comma-separated, for example `region, storageClass`; dimensions are optional and values come from the reporter; a shortcut adds the cluster dimension `region` |

The pricing source cannot be changed later: the two sources report different payloads (quantity vs amount), so align with the collector before creating.

### Edit and delete

- Editing updates display name, description and replaces the whole dimension set. **Removing an existing dimension** makes subsequent reports carrying that dimension fail server-side validation (422); notify the reporting side first.
- Deleting counts price rules first: if rules exist, the dialog shows the count and a **Go to timeline** action. Deleting a meter removes the reporting contract permanently, while already reported usage records remain.

### Meter detail and pricing

Click a meter name to open its detail page with ID, metric, unit, pricing source, description and dimensions. The lower part depends on the pricing source:

- **Rule pricing**: shows the price timeline / rule list (the same components as the SKU pricing workbench);
- **Reported by service**: explains that amounts come from usage reports; no platform price rules are maintained.

![Meter detail and price timeline: metering info above, active rules grouped by condition below](/assets/screenshots/billing/catalog-meter-timeline-01.webp)

### Meter templates

The **Meter templates** tab on the catalog home maintains reusable templates (columns: template name / ID, suggested service, metric / unit, pricing source, preset dimensions and description). Fields include display name, preset ID, suggested service (optional; empty means generic), suggested metric / unit / pricing source, description and preset dimensions.

Templates only prefill the creation form: they can be picked across services, still freely edited after applying, and modifying or deleting a template never affects existing meters, price rules or historical usage.

![Meter template list: name/ID, suggested service, metric/unit, pricing source and preset dimensions](/assets/screenshots/billing/catalog-presets-01.webp)

## Price rules and timeline

The SKU detail page and rule-priced meter detail page share the same pricing workbench with two views: **Timeline** and **Rule list**.

![SKU detail price timeline: condition tag groups, timeline and rule bars marking active and overridden rules](/assets/screenshots/billing/catalog-sku-timeline-01.webp)

### Reading the timeline

| Marker | Meaning |
| --- | --- |
| Green bar (Active) | The highest-priority rule matching right now |
| Orange bar (Expiring within 7 days) | Rule is about to expire; add a replacement |
| Hatched bar (Overridden) | Another rule in the same group wins |
| Dotted gap | No effective rule in this interval; **click the gap to fill it with a new rule** |
| Blue vertical line (Now) | Current system time |
| Condition tag group | Rules in one group compete; **within a group, later effectiveTimestamp wins** |

### Append a price rule

Click **Append price rule** and fill in:

| Field | Meaning |
| --- | --- |
| Rule name | Required, for example `December 2026 standard price` |
| Pricing unit preset | Pick a pricing block such as core-hour, card-hour, GiB-month (30 days), thousand requests, million tokens or minute; the form shows the `unitQuantity = x` conversion |
| Quantity | Raw units per pricing block, for example `3600` |
| Unit price (CNY) | Price per pricing block; `0.5` with quantity `3600` means CNY 0.5 per 3600 raw units; **`0` means free** |
| Matching labels | `key=value` pairs separated by commas, for example `vendor=huawei, model=Ascend-910C`; **empty matches everything** |
| Cluster (region) | Optional. Pick from the cluster list or type a cluster ID; empty means the generic default price, and clusters without their own price fall back to it; IDs cannot contain commas, equals signs or whitespace |
| Effective at | Inclusive start of the rule |
| Expires at | Exclusive end, must be later than the effective time |

Selection rule: every equality condition in the request must appear in the rule labels (names and values identical); among matching rules in a group, the latest effective / highest-priority rule wins.

### Duplicate, rename and delete

- **Duplicate price** creates a new rule from an existing one — handy for price changes that keep conditions and only alter amount and period.
- **Edit rule name** only changes the display name; price, conditions and validity stay unchanged.
- **Delete rule** makes subsequent pricing re-evaluate remaining valid matching rules; **missing price makes pricing fail**. Accepted bill amounts and order terms stay fixed and are never rewritten.

### Price evaluation

In the rule list / timeline, **Evaluate price** asks the backend for the matched rule and final amount for a SKU or meter given a quantity, occurrence time and conditions.

| Input | Meaning |
| --- | --- |
| Quantity | Purchase quantity for SKUs; raw units (for example `core_second`) for meters; non-negative decimal |
| Occurrence time | Usage prices at the service period start; subscriptions at the period start. Historical or future times are allowed, not restricted to whole hours |
| Price conditions | Same `key=value` conditions as rules, including the `region` cluster dimension |

The result shows the matched rule and amount and **creates no charge**; actual fees are whatever the business accepted and stored. Before changing prices you can also run a **historical usage What-if impact evaluation**.

## Offers

An **Offer** bundles SKUs into a sellable package with a fixed cycle and fixed amount. Columns: offer (name + identifier), product name, included items (SKU × quantity/month), selling price, sales status and actions.

Selling price is either **standard price → bundle price** when the item has a fixed agreed amount (both are shown when they differ), or **billed at catalog price per period**. Sales status is **On sale** or **Withdrawn**.

![Offer list: offer, product, bundle items, selling price (standard/bundle) and sales status](/assets/screenshots/billing/catalog-offers-01.webp)

### Create / edit an offer

1. Click **Create offer** at the top right.
2. Enter an **offer name** (for example `H100 2-card quarterly bundle`).
3. Add **bundle items** one by one:

   | Field | Meaning |
   | --- | --- |
   | Product type | Required; a product in the current service |
   | Included SKU | Required; only SKUs under the chosen product |
   | Quantity | Units of this SKU per subscription cycle, for example `2`; non-negative decimal |
   | Cycle | Monthly (1 month), yearly (12 months) or custom (an integer from 1 to 36 months) |
   | Fixed agreed amount per period (CNY/month) | The agreed amount per cycle for this item |

4. An offer can contain several items, but **all items must belong to the same product**; crossing products is rejected with a message saying all items of an offer must belong to the same product.
5. Click **Create offer** / **Save changes**; editing also shows the first-period amount and a price preview.

![Create offer dialog: offer name and bundle items (product type, included SKU, quantity, cycle, fixed amount per period)](/assets/screenshots/billing/catalog-offer-create-01.webp)

### Publish / withdraw / delete

| Action | Effect |
| --- | --- |
| Withdraw | Stops accepting new subscriptions; **existing subscriptions continue under their accepted terms** |
| Publish | Accepts new subscriptions again |
| Delete | Irreversible for the offer; existing subscriptions keep running under the original agreement |

## Preferences (service settings and webhooks)

The **Preferences** tab maintains the service profile and business notifications.

### Basic information

Shows the immutable product ID, name and description. **Edit basic information** only changes display name and description and preserves notification settings.

### Business notifications (Webhook)

Billing pushes events to the business service in the **Billing → service** direction (usage reports go the other way, service → Billing). The endpoint and credentials are supplied by the service and configured here.

| Field | Meaning |
| --- | --- |
| Notification endpoint | The service's HTTP(S) endpoint, reachable from Billing |
| Authentication | **HMAC-SHA256 signature** (recommended), **Bearer token**, or both |
| Signing secret / bearer token | Shared with the receiver; **credentials are not shown after saving** — only the endpoint is returned, and you re-enter them when editing |
| Keep existing authentication | Update only the endpoint and keep existing secret/token; switching auth mode clears unused credentials |

![Preferences: basic information, business notifications (configured, auth mode, endpoint) and notification events](/assets/screenshots/billing/catalog-settings-01.webp)

### Notification events

| Event | When | What the receiver should do |
| --- | --- | --- |
| `order.paid` | After an order for this service is paid | Provision or renew by SKU, quantity, source annotations and service period |
| `debt.changed` | On first connection to sync account state, and when the account falls into or recovers from arrears | Apply or lift consumption restrictions by policy; debt state is broadcast to every service with notifications configured |

**Integration contract** (open **Integration guide and event example** for the full example and signature formula):

- Expose an HTTP POST endpoint, parse JSON, verify that `organization` and `service` match; handle debt events per organization.
- Signature: send `X-Billing-Timestamp` and `X-Billing-Signature`; `sha256=HMAC-SHA256(secret, timestamp + "\n" + rawBody)` over the raw body, and check the timestamp window. With Bearer, verify `Authorization: Bearer <token>`.
- Accept and deduplicate: persist the task and return 2xx; deduplicate by order ID; accept debt updates using organization and `resourceVersion`. Retries may deliver duplicates, so the service owns deduplication.
- Troubleshooting: order details show notification status, attempts and last delivery time, and operators can **Retry notification**; order and balance queries cover missed notifications; changing configuration triggers a debt-state sync.
- Removing notifications deletes the endpoint and all credentials and stops delivery; restoring requires entering the full configuration again, while existing orders and payments remain.

## Troubleshooting

| Symptom | Likely cause | What to do |
| --- | --- | --- |
| Cannot delete service / product / SKU / meter | Child SKUs, active price rules or related resources still exist | Delete lower levels first; for SKUs delete/expire active rules; for meters clear rules in the timeline |
| ID must change after creation | Service, product and SKU IDs are immutable | Create a new one and withdraw/delete the old one |
| Realtime price shows `-` or `undefined` | No active price rule, or expired / non-matching rules | Fill timeline gaps or append a rule |
| A timeline bar is hatched | Overridden by a later or higher-priority rule in the same condition group | Expected; adjust conditions or validity if it should win |
| Old bills changed after a price change? | They do not; accepted amounts are fixed | New prices only affect later pricing; history uses accepted results |
| Evaluation differs from expectation | Missing or mismatched condition labels, or occurrence time falls in a gap | Check `key=value` conditions and occurrence time; try a What-if run first |
| Offer fails to save | Items span different products | Pick SKUs under a single product for one offer |
| Reports rejected with 422 after creating a meter | Removed dimension still reported, or metric/unit mismatch | Restore the dimension or notify the reporter; verify metric and unit |
| The business service receives no notification | Notifications not configured, endpoint unreachable, or auth/signature mismatch | Verify endpoint and auth mode under Preferences; test with the signature formula in the guide |

## Related

- [Operations Overview](/billing/admin)
- [Tenant Accounts](/billing/admin-tenants)
- [Billing Center Overview](/billing)
- [My Subscriptions](/billing/subscriptions)
- [Home](/billing/account)
