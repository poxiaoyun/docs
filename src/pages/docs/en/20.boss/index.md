---
title: Overview
updated: '2026-12-21'
author: Rune Docs Team
description: What BOSS is for, what the nine top-level entries do, when the left sidebar switches groups, and which steps a platform administrator should take first.
tags:
  - boss
  - overview
---

# Overview

BOSS (shown as **BOSS Platform** in the top-left corner) is the **platform-administrator-only** management console. It manages accounts, tenants, compute resources and platform-wide switches. The business-facing consoles are the **AI Platform** and **Moha Hub** — separate entries, separate menus, but the same data: the user you create here is the person who later signs in to the AI Platform.

After reading this page you will know where each of the nine top-level entries leads, why the left sidebar sometimes shrinks, where the three cluster sub-menus come from, and what to do first when you take over a platform.

:::tip How the two sides split the work
BOSS answers "who may use the platform, and how much" (accounts, tenants, quotas, clusters, platform switches). The AI Platform and Moha Hub answer "how exactly" (create an inference service, run fine-tuning, upload models). What you configure in BOSS decides what is possible in the AI Platform.
:::

## BOSS versus the AI Platform

| Item | BOSS (this console) | AI Platform / Moha Hub |
| --- | --- | --- |
| Who uses it | Platform administrators and operations staff | Tenant admins, developers and members |
| What you mainly do | Create accounts and tenants, allocate compute, manage clusters, review content | Create inference services, run fine-tuning, manage models and datasets |
| How much data you see | Every tenant on the platform | Only the tenants you belong to |
| How to get in | Open the admin console with an administrator account | Sign in to the AI Platform with a normal account |

Both sides share the same accounts and tenants, so any change you make in BOSS immediately affects what users see.

## The nine top-level entries

The top bar is the product-level navigation: clicking one entry replaces the whole left sidebar.

| Top entry | What you land on | Left sidebar shows |
| --- | --- | --- |
| Home | Platform overview cards: resource totals, gateway traffic, items needing attention | Overview |
| AI Platform | Cluster Management, Tenant Clusters, Applications; inside a cluster three cluster groups | AI Platform / Cluster Status / Resource Management / Operations Management |
| Moha Hub | Models, Datasets, Images, Spaces, Mirror, Audit Logs, Image Push, Space Access, Announcements, Banners | Asset Management / Data Sync / Security Audit / System Settings |
| Model Gateway | Performance / Operations / Channel dashboards, channels, model metadata, rate plans, billing, subscriptions, call logs, moderation, gateway config, currency | Model Gateway / Model Services / User Management / Security Services / Platform Settings |
| **Billing Center** | Operations overview, tenant accounts, catalog and pricing (standalone app `/billing`) | Operations Console / Product Catalog |
| Account Center | Users, tenants, plus Authentication policy, Third-party authentication, Email providers and SMS providers under System Management | Account Center / System Management |
| Platform Settings | System members, per-product settings, license, platform audit | Platform |
| **Platform Alerts** | Overview, alert rules, alert history, alert channels | Platform Alerts |
| **Digital Twin** | Introduction page with an entry button | Platform (this page has **no** sidebar entry) |

**Billing Center**, **Platform Alerts** and **Digital Twin** are top-level entries; the Billing Center is a separate application opened with a full page load.

## Sidebar groups

The left sidebar only shows the groups of the current area. If a menu seems to be missing, you are most likely in another area rather than missing a permission.

| Group | Shown when | Items |
| --- | --- | --- |
| Overview | You are on Home | Home |
| AI Platform | AI Platform area, application pages | Cluster Management, Tenant Clusters, Applications |
| Account Center | Account Center area | User Management, Tenant Management |
| System Management | Account Center area | Authentication policy, Third-party authentication, Email providers, SMS providers |
| Asset Management | Moha Hub area | Models, Datasets, Images, Spaces |
| Data Sync | Moha Hub area | Mirror |
| Security Audit | Moha Hub area | Audit Logs |
| System Settings | Moha Hub area | Image Push, Space Access, Announcements, Banners |
| Model Gateway / Model Services / User Management / Security Services / Platform Settings | Model Gateway area | Performance / Operations / Channel dashboards; Channel Management, Model Configuration, Rate Plans, Tenant Billing, Plan Management, Subscriptions, Pricing Exceptions, Quota Plans; API Keys, Call Logs; Sensitive Words, Policies, Hit Records; Gateway Configuration, Currency Configuration |
| App Store | AI Platform area, application pages | App Market, Market Categories, Banners |
| Platform Alerts | Platform Alerts area | Overview, Alert Rules, Alert History, Alert Channels |
| Platform | Platform settings area, platform audit | System Members, Platform Settings, AI Platform Settings, Moha Hub Settings, Gateway Settings, License, Platform Audit, Digital Twin |
| Cluster Status | Inside a cluster | Cluster Status, Node Status, Accelerator Status |
| Resource Management | Inside a cluster | Resource Pool, Resource Flavors, Tenant Resources, Resource Approvals |
| Operations Management | Inside a cluster | Workloads, Access Management, Storage Management, Data Warmup, System Apps, Scheduling, Scheduler Management, Log Management, Alerts |

## Three levels inside a cluster

Opening any cluster from **Cluster Management** replaces the sidebar with three cluster-specific groups:

| Group | Items | What it is for |
| --- | --- | --- |
| Cluster Status | Cluster Status, Node Status, Accelerator Status | Three dashboards: whole cluster, per node, per accelerator |
| Resource Management | Resource Pool, Resource Flavors, Tenant Resources, Resource Approvals | How nodes are grouped, flavors defined, quotas granted, and tenant requests reviewed |
| Operations Management | Workloads, Access Management, Storage Management, Data Warmup, System Apps, Scheduling, Scheduler Management, Log Management, Alerts | What runs in the cluster, how entries are exposed, how data is warmed, how it is scheduled, how to investigate problems |

The three dashboards share one renderer and differ only by the last address segment. **Storage Management** includes disk management where a data disk can be marked as a warmup disk; **Resource Approvals** handles tenant quota-increase requests; **Alerts** is a real rule page, not a placeholder.

## First steps for a platform administrator

1. **Create a tenant**: **Account Center → Tenant Management**, click **Add tenant**. See [Tenant Management](/boss/iam/tenants).
2. **Create a user**: **Account Center → User Management**, click **Add user**, and give the generated password to the person. See [User Management](/boss/iam/users).
3. **Add the user to the tenant with a role**: **Account Center → Tenant Management**, click the tenant, switch to **Members** and click **Add member**.
4. **Connect compute**: **AI Platform → Cluster Management** to add clusters, then configure **resource pools** and **resource flavors** inside the cluster. See [Rune Admin](/boss/rune-admin).
5. **Enable clusters and grant quota**: **AI Platform → Tenant Clusters** enables a cluster for a tenant; then create quotas under the cluster's **Tenant Resources**. See [Tenant Clusters](/boss/rune-admin/tenant-clusters) and [Tenant Resources & Quota](/boss/rune-admin/tenants).
6. **Open billing accounts**: **Billing Center → Tenant Accounts** opens financial services for tenants, and configure products and pricing. See [Billing Center operations console](/billing/admin) and [Catalog & Pricing](/billing/admin-catalog).
7. **Configure sign-in and notifications**: **Account Center → System Management** for authentication policy, email and SMS providers; **Platform Alerts → Alert Channels** for where alerts are sent. See [Authentication Policy](/boss/iam/authentication-policy) and [Alert Channels](/boss/settings/alert-channels).
8. **Configure the platform as needed**: the **Platform** group holds Platform Settings, AI Platform Settings, Moha Hub Settings, Gateway Settings and more. See [Platform](/boss/settings).

:::info Order matters
Without tenants, users have no owner; without clusters, enablement and quotas, tenants get no compute; without an opened billing account, tenants cannot buy plans. Follow steps 1–6 so later pages never have nothing to select.
:::

## Troubleshooting

| Symptom | Likely cause | What to do |
| --- | --- | --- |
| Left sidebar shows only two or three items | The top navigation is in another area | Click the target area at the top first |
| Cannot find "Alert Channels" or "Digital Twin" | They are not separate groups; Alert Channels sits under Platform Alerts and Digital Twin under Platform | Use the matching top entry |
| Cannot find "Authentication Policy" | It is under **System Management** in the **Account Center** area | Click **Account Center** at the top, then check the sidebar |
| Cannot find "Tenant Resources" | It only appears after entering a cluster | Open a cluster from **Cluster Management** |

## Related

- [Home](/boss/dashboard)
- [Account Center](/boss/iam)
- [Authentication Policy](/boss/iam/authentication-policy)
- [Model Gateway](/boss/gateway)
- [Billing Center](/billing)
- [Moha Repository Management](/boss/moha-admin)
- [Rune Admin](/boss/rune-admin)
- [Platform](/boss/settings)
- [Platform Alerts](/boss/settings/alerts)
- [Alert Channels](/boss/settings/alert-channels)
- [Digital Twin](/boss/digital-twin)
