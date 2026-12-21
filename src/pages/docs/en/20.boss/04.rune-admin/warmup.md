---
title: Data Warmup
updated: '2026-12-21'
description: 'Create data warmup tasks in a cluster: distribute models or datasets to node warmup disks, verify them and publish read-only volumes.'
tags:
  - boss
  - rune-admin
---

# Data Warmup

**Data Warmup** pre-distributes a model or dataset to local warmup disks on cluster nodes. After every participating node passes verification, read-only storage volumes (ReadOnlyMany) are published. Applications using these volumes are scheduled only onto those verified nodes, shortening the read path and avoiding origin fetches.

Warmup volumes also appear on the tenant side in [File Storage](/rune/console/storage): their origin is marked **Data Warmup** and they can only be viewed and deleted.

![Data Warmup page: Create warmup at the top, pool overview cards for redundancy, warmed data, warmup files and warmable data, then the task list with source, type, size, status, node verification progress and target](/assets/screenshots/boss/rune-warmup-01.webp)

## How to open it

Open a cluster, then click **Data Warmup** under **Operations Management** on the left. If the cluster has not installed the warmup Controller, the page asks you to install it and wait until ready.

## Page layout

| Block | What it shows |
| --- | --- |
| Warmup pool overview | Total node warmup disk capacity, warmed data, remaining capacity, warmed files and warmable data (minimum free capacity across nodes) |
| Node warmup disk usage | Usage of each node's warmup disk |
| Warmup task list | Task, source, kind (model / dataset), data size, phase, node verification progress, publications and actions |

## Create a warmup task

Click **Create Warmup** and fill in:

| Field | Notes |
| --- | --- |
| Source | Choose a source (such as Moha or a compatible registry); defaults to the current site, can be a compatible mirror |
| Resource kind | Model or dataset |
| Repository | Organization/name, searchable in candidates |
| Revision | Branch, tag or commit; empty uses the default, pinned to a commit after creation |
| Token | Optional; needed for private repositories |
| Volume name | Up to 253 chars: lowercase letters, digits, hyphens and dots, each segment starts/ends alphanumeric |
| Target workspaces | Workspaces to publish the read-only volume into |

:::info Only nodes with a warmup disk participate
Nodes without a warmup disk are skipped and shown as "Skipped"; they do not download or verify. Read-only volumes are published only after every participating node passes verification.
:::

![Create warmup form: repository and revision at the top (source, resource type, repository, revision), workspace and volume name at the bottom](/assets/screenshots/boss/rune-warmup-02.webp)

## Task phases and verification

| Phase | Meaning |
| --- | --- |
| Waiting | Queued |
| Downloading | Nodes downloading |
| Verifying | Verifying downloaded data |
| Publishing | Creating read-only volumes |
| Complete | All nodes verified and volumes published |
| Failed | See the failure reason; **Retry** is available |

Node verification states: Unverified / Pending / Verified / Failed / Skipped. Expand a task to inspect target nodes, repository and pinned revision, content ID, and published vs. pending publications.

## Task actions

- **Edit**: only add workspaces; existing workspaces stay. Saving re-runs warmup at the pinned revision;
- **Retry / re-warmup**: redistribute at the pinned content revision and re-read download credentials;
- **Clear P2P cache**: clears shared network cache only; node data, PVC, PV and the task remain, and data is fetched again when needed;
- **Delete**: removes warm data on all target nodes plus generated PVCs/PVs; irreversible. Stop workloads using these volumes and wait for unmount first.

## Troubleshooting

| Symptom | Likely cause | What to do |
| --- | --- | --- |
| Warmup Controller not found | Component not installed or not ready | Install it and refresh |
| Node shows Skipped | No warmup disk configured | Mark a data disk as warmup in [Storage Management](/boss/rune-admin/storage-cluster) |
| Volume name conflict | A volume with the same name already exists in the workspace namespace | Change the volume name or workspace |
| Task failed | Expired credential, unreachable repository or insufficient disk | Read the failure reason; retry reads the current login session's credential |

## Related

- [Storage Management](/boss/rune-admin/storage-cluster)
- [Tenant Resources](/boss/rune-admin/tenants)
- [File Storage (tenant side)](/rune/console/storage)
