---
title: Platform Alerts Overview
updated: '2026-12-21'
description: 'See platform alerts across clusters: firing count, severity split, resolved in 24h and affected instances, with links to rules and history.'
tags:
  - boss
  - alerts
---

# Platform Alerts Overview

**Platform Alerts** is a dedicated top-level BOSS entry that gathers built-in alerts from all clusters in one place: what is firing now, how severe it is, and how many instances and nodes are affected. Click **Platform Alerts** in the top navigation; the sidebar has **Overview / Alert Rules / Alert History / Alert Channels**.

![Platform Alerts Overview: attention banner and filters on top, metric cards (firing alerts, critical, warning, resolved in 24h, affected instances, enabled rules), then the firing alert list and impact overview](/assets/screenshots/boss/platform-alerts-01.webp)

## What the overview shows

Top banner: when everything is fine it reads "The platform is running normally; no alerts need attention"; otherwise it shows the attention count, severity split and affected instances.

| Card | Meaning |
| --- | --- |
| Firing alerts | Currently firing alerts and how long they have lasted |
| Critical | Critical alerts needing immediate action |
| Warning | Warning alerts, including pending acknowledgements |
| Resolved (24h) | Alerts resolved in the last 24h and the recovery rate |
| Affected instances | Instances affected, plus clusters / nodes scope |
| Enabled rules | Enabled rules and covered templates |

## Alert list

The **In progress** list on the left filters by **severity** (All / Critical / Warning / Info) and **status** (All / Firing / Recently resolved), and searches rule name, summary or cluster; each row shows the alert summary, cluster and node, rule ID, duration and severity. On the right, **Impact overview** summarizes affected clusters and instances, longest duration, handling progress and recent activity. The page refreshes every 30 seconds, and you can refresh manually.

:::tip Platform alerts vs. application alerts
- **Platform alerts** (here): built-in rules configured per cluster template, covering platform and cluster health.
- **Application alerts**: rules configured by tenants in an instance's Alerts tab, see [Alerts (console)](/rune/console/alerting).
:::

## Related

- [Alert Rules](/boss/settings/alert-rules)
- [Alert History](/boss/settings/alert-history)
- [Alert Channels](/boss/settings/alert-channels)
