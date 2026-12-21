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

## How to open it

BOSS top navigation **Platform Alerts** → **Alert Rules** on the left.

## List and actions

| Column | Meaning |
| --- | --- |
| Rule name | Display name of the rule |
| Group | Platform components / Kubernetes / OS / Hardware / Accelerators |
| Target | Scope the rule applies to |
| Template | Built-in template (one rule per template per cluster) |
| Status | Enabled / Paused / Unknown |
| Severity | Critical / Warning / Info |
| Duration / Notify interval / Channels | Trigger condition and notification |

Actions:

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
