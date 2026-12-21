---
title: Resource Approvals
updated: '2026-12-21'
description: 'Approve tenant resource requests in a cluster: inspect the manifest and approve or reject.'
tags:
  - boss
  - rune-admin
---

# Resource Approvals

Tenant administrators can submit **resource requests** (raising tenant quota limits) on the **Compute Clusters** page. Platform administrators review them here: inspect the manifest and choose **Approve** or **Reject**.

![Resource Approvals list: per-tenant resource status, created time and View request action](/assets/screenshots/boss/rune-resource-approvals-01.webp)

## How to open it

Open a cluster, then click **Resource Approvals** under **Resource Management** on the left.

## The list

| Column | Meaning |
| --- | --- |
| Tenant | Tenant that submitted the request |
| Status | Pending / Approved / Rejected; "None" when no request exists |
| Created at | Submission time |
| Manifest | **View request** opens a dialog comparing current limits, current usage and requested new limits |

![Resource manifest dialog: compares current limits, current usage and requested new limits item by item](/assets/screenshots/boss/rune-resource-approvals-02.webp)

## Approve or reject

- **Approve**: after confirming the manifest, the tenant's quota limits are updated;
- **Reject**: the request leaves the flow; the tenant can adjust and submit again;
- Only one pending request per tenant per cluster is allowed; if quotas change before approval, the page asks the tenant to resubmit.

:::tip Check usage before approving
A new limit cannot be lower than current usage. The manifest shows current limit, usage and requested limit; confirm it does not squeeze running workloads.
:::

## Troubleshooting

| Symptom | Likely cause | What to do |
| --- | --- | --- |
| No pending entries | Tenant has not submitted, or all are handled | Wait for the tenant to submit on the Compute Clusters page |
| Approval says quotas changed | Tenant quotas changed after submission | Ask the tenant to refresh and resubmit |
| Tenant cannot submit | A pending request already exists for that cluster | Handle the existing request first |

## Related

- [Tenant Resources](/boss/rune-admin/tenants)
- [Quotas (tenant side)](/rune/console/quota)
- [Compute Clusters (tenant side)](/rune/console/tenant-clusters)
