---
title: 'Rune Console'
updated: '2026-12-21'
description: 'Using Rune for the first time? Learn the five sidebar groups, the Region and Workspace selectors, and the one deployment flow every instance shares.'
tags:
  - rune
  - console
---

# Rune Console

The Rune console is where you use the AI platform in a browser: deploying models as services, running fine-tuning jobs, opening development environments, installing applications and labeling data all happen in this interface. This page helps you learn the whole screen: what each sidebar menu does, how **Region** and **Workspace** differ, and why every feature is operated the same way.

:::tip Analogies to build intuition

- A cluster (called **Region** on screen) is like a data center building with many machines inside.
- A workspace is like one office inside that building, shared by colleagues.
- An instance is like a machine opened inside the office from a template — inference services, fine-tuning jobs, development environments, application containers and data labeling are all instances.
- A **batch inference job** is the exception: it sends a batch of data through, so it does not occupy an office and finishes on its own.

:::

## Before you start

- Sign in and select a company/tenant first.
- Before using any feature, confirm that **Region** and **Workspace** are selected in the top-left of the page.
- The **Home** group is open to all members; **Compute Services, Model Development, Data Services and Utility Tools** require your tenant role to be **Administrator** or **Developer**.
- The tenant must also have **enabled the current cluster**; otherwise the content area is replaced by an activation notice (see [Prerequisites](/rune/guide/prerequisites)).

![Console overview: region and workspace selectors, sidebar menus, alerts bell on the right](/assets/screenshots/rune/console-01.webp)

Both selectors are global: switching the **region** swaps the pool of machines, and switching the **workspace** swaps the office. The quota cards on the workspace overview report the current workspace's usage, so the numbers follow the selector.

## First, get to know the two selectors at the top

There are two selectors in the top-left of the page, and the data on every page follows them:

| Selector | Plain explanation | What happens when you switch |
| --- | --- | --- |
| Region | A data center; decides which batch of machines is used | The available compute and workspaces change with it |
| Workspace | A resource boundary inside the tenant; members share its quota, storage, and instances | Every list on the left refreshes to that workspace; instances in different workspaces are invisible to each other |

- After switching **Region**, Rune automatically selects the first workspace under that region.
- After switching **Workspace**, every list in the left sidebar refreshes to the resources of that workspace.

:::tip Not being able to switch inside a detail page is normal
When you open an instance detail or a storage volume detail, these two selectors become unclickable to prevent accidental switching. To switch to another workspace, go back to a list page first.
:::

## Sidebar structure

The left navigation after signing in is split into five groups (some environments hide **Batch Inference**):

| Group | Menu items | Purpose |
| --- | --- | --- |
| Home | Workspace overview, My applications | See the current workspace's assets; manage the tenant's own application packages |
| Compute Services | Inference Service, Application Containers, Batch Inference | Deploy online inference, application containers and batch jobs |
| Model Development | Development Service, Training & Fine-tuning, Model Evaluation, Metrics Service | Development environments, fine-tuning, evaluation and experiment tracking |
| Data Services | Data Labeling, File Storage | Labeling jobs and shared storage volumes |
| Utility Tools | Instance Presets, Logging Service | Reuse deployment parameters and inspect logs |

Compute Services, Model Development, Data Services and Utility Tools require your tenant role to be **Administrator** or **Developer**.

:::info Why do I not see Batch Inference
**Batch Inference** is shown only where the deployment enables it; some environments ship with it turned off. Missing it does not affect anything else.
:::

### Tenant management lives outside the console sidebar

Click your avatar → **Tenant** to enter company/tenant settings; the sidebar there shows **Compute Resources → Compute Clusters** (formerly Tenant Clusters) plus quotas, resource flavors and workspaces. See [Compute Clusters](/rune/console/tenant-clusters) and [Quotas](/rune/console/quota).

## What else is in the top bar

Besides the two selectors, the header offers:

- **Alerts bell**: shows a red dot and count when unread; opens the alert inbox with all/unread, mark one/all read and delete. See [Alerts](/rune/console/alerting).
- **Billing Center**: open the Billing Center for accounts, subscriptions, orders, bills and costs. See [Billing Center](/billing).
- **Account menu**: personal center, switch company/tenant, sign out, etc.

## Every instance looks the same

Whatever you deploy, the platform calls it an **instance** and only the type differs:

| Menu | What you can use it for |
| --- | --- |
| Inference Service | Deploy a model as an online service that others can call |
| Application Containers | Deploy containerized applications or databases, or deploy from the app store |
| Training & Fine-tuning | Take an existing model and train it further so it fits your business better |
| Development Service | Open an interactive development environment with Jupyter / VSCode |
| Metrics Service | Deploy an experiment tracking service to record training curves |
| Model Evaluation | Deploy an evaluation service to score your models |
| Data Labeling | Deploy a labeling instance: import data, label it and export results |

Because they share one model, the operations are completely consistent. The first time you open a list, three guide cards usually explain the recommended flow.
**Batch Inference** is not in this table: it submits jobs, not instances.

## The shared four steps for deploying anything

1. Click the corresponding feature in the left sidebar, for example **Inference Service**.
2. Click the **Create …** button in the top-right (for example **Create Inference Service**) to open the template picker (App Market).
3. Pick a template, confirm the **Version**, and click **Deploy**.
4. Fill in the basic info and parameters, then click **Confirm** to submit.

:::tip What you fill in is decided by the template
Apart from fixed items such as "Name, Description", the other parameters all come from the chosen template. Different templates ask for different things, so do not carry one page's field list over to another template.
The parameter card's top-right corner offers **default values** and a form / JSON switch.
:::

## What the instance detail page shows

Click an instance name in a list to open its detail page; all types share the same page:

| Tab / menu | Content |
| --- | --- |
| Overview | Basic info and the pod list; application containers also list associated storage volumes and mount status |
| Resources | A resource relationship graph for this instance |
| Monitoring | Resource usage curves for the instance |
| Logging | The instance's runtime logs |
| Events | The system event stream, used to diagnose failures |
| Image snapshots | Development Service only; saves the current environment as an image |
| Alerts | Alert rules and alert history for this instance |
| **Refresh** in the top-right | Pull the current page's data again immediately |
| **Actions** in the top-right | Edit, Start / Stop, Re-run, Scale, Save as Instance Preset, Delete; **Scale** appears only when the instance has something that can be scaled |

:::warning Deleting clears the resources too
Deleting some resources (instances, storage volumes, etc.) requires a second confirmation and may ask you to type the name. Deleting an instance also releases the compute and related resources it used, and cannot be undone.
:::

## Confirming the result

- After creating, the instance appears in the list; **Status** first shows Pending / Installing, then becomes **Running** or **Healthy**.
- One-off tasks can be re-run after they finish.
- If the status stops at **Processing failed**, open the detail page and check the **Events** and **Logging** tabs.

## Related

- [Workspace Overview](/rune/console/dashboard)
- [My Applications](/rune/console/my-applications)
- [Batch Inference](/rune/console/batch-inference)
- [Presets](/rune/resources/presets)
- [Compute Clusters](/rune/console/tenant-clusters)
- [App Market](/rune/console/app-market)
- [Inference Service](/rune/console/inference)
- [Training & Fine-tuning](/rune/console/finetune)
- [Development Service](/rune/console/devenv)
- [Application Containers](/rune/console/app)
- [File Storage](/rune/console/storage)
- [Data Labeling](/rune/console/labeling)
- [Alerts](/rune/console/alerting)
- [Billing Center](/billing)
- [Create Workloads](/rune/guide/workloads)
