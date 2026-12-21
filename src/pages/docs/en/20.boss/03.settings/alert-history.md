---
title: Alert History
updated: '2026-12-21'
description: 'Query platform alert firing and recovery records across clusters, filter by severity and status, and clean up history.'
tags:
  - boss
  - alerts
---

# Alert History

**Alert History** records every firing and recovery of platform alerts for post-incident review: which rule fired, on which cluster/target, when, and how many times.

## How to open it

BOSS top navigation **Platform Alerts** → **Alert History** on the left.

## List and filters

- Filter by **severity** (All / Critical / Warning / Info) and **status** (All / Firing / Recently resolved); search is available;
- Columns: rule name, status, severity, cluster, target, time, trigger count and description (with current value);
- Refresh manually; when empty it shows "No alert history".

Status values match application alerts: Firing / Pending / Inactive / Paused / Resolved / Unknown / Error.

:::info Deleting history only clears records
It does not delete rules or make an incident disappear; rules are managed separately in [Alert Rules](/boss/settings/alert-rules).
:::

## Related

- [Platform Alerts Overview](/boss/settings/alerts)
- [Alert Rules](/boss/settings/alert-rules)
- [Alert Channels](/boss/settings/alert-channels)
