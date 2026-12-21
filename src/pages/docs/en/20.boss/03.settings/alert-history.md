---
title: Alert History
updated: '2026-12-21'
description: 'Review platform alert firing and recovery records across clusters, select rows in bulk and clean up history.'
tags:
  - boss
  - alerts
---

# Alert History

**Alert History** records every firing and recovery of platform alerts for post-incident review: which rule fired, on which cluster/target, when, and how many times.

![Platform alert history: search and filters above; table lists cluster, alert scope, rule name, status, severity, occurred time, trigger count and description](/assets/screenshots/boss/alert-history-01.webp)

## How to open it

BOSS top navigation **Platform Alerts** → **Alert History** on the left.

## List

The top has **Refresh**; checkboxes support bulk deletion and the row menu deletes a single record. Columns:

| Column | Meaning |
| --- | --- |
| Cluster | Cluster where the alert occurred |
| Alert scope | Scope tag such as platform alert or cluster alert |
| Rule name | Rule ID that fired |
| Status | Firing / Resolved, etc. |
| Severity | Critical / Warning / Info |
| Occurred at | Time of this firing or recovery |
| Trigger count | How many times this record has fired |
| Description | Template summary, condition and current value |

When there are no records the table shows empty data.

:::info Deleting history only clears records
It does not delete rules or make an incident disappear; rules are managed separately in [Alert Rules](/boss/settings/alert-rules).
:::

## Related

- [Platform Alerts Overview](/boss/settings/alerts)
- [Alert Rules](/boss/settings/alert-rules)
- [Alert Channels](/boss/settings/alert-channels)
