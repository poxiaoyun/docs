---
title: Alert Rules
updated: '2026-12-21'
description: 'Manage platform built-in alert rules per cluster: enable, pause, thresholds and notification channels.'
tags:
  - boss
  - alerts
---

# Alert Rules

This page manages all platform built-in alert rules, configured **per cluster**: each template may have only one rule in a cluster. Rules cover groups such as platform components, Kubernetes, operating system, hardware and accelerators.

![Platform alert rules list: Add alert rule at the top; the table lists each cluster's rule name, group, alert template, duration, notify interval, channels and status](/assets/screenshots/boss/alert-rules-01.webp)

## How to open it

BOSS top navigation **Platform Alerts** → **Alert Rules** on the left.

## List and actions

| Column | Meaning |
| --- | --- |
| Cluster | Cluster that owns the rule (all clusters listed together, each row labelled with its cluster) |
| Rule name | Display name, sortable |
| Group | OS / platform components / Kubernetes / hardware / accelerators, etc. |
| Template | Built-in template name (one rule per template per cluster) |
| Duration | Severity and duration, e.g. "Warning: 2m" |
| Notify interval | Repeat interval for notifications |
| Channels | Bound channels such as inbox, Feishu or email |
| Status | Enabled / Paused / Unknown |

**Add alert rule** is at the top right, and the list can be refreshed. Actions:

- **Add alert rule**: pick a template, severity, threshold and bind channels;
- Row menu **Edit alert rule**: adjust threshold, duration, interval and channels;
- **Pause / Resume**: temporarily disable without deleting configuration;
- **Delete**: remove the rule (confirmation required).

:::info Configure channels first
Selectable channels come from [Alert Channels](/boss/settings/alert-channels) plus the built-in inbox; with no Feishu/email channel configured you can still deliver to the inbox only.
:::

## Related

- [Platform Alerts Overview](/boss/settings/alerts)
- [Alert History](/boss/settings/alert-history)
- [Alert Channels](/boss/settings/alert-channels)
- [Cluster Alerts](/boss/rune-admin/alerts)
