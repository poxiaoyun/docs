---
title: Storage Management
updated: '2026-12-21'
description: 'Manage storage in a cluster: disk purposes, external storage instances and storage classes.'
tags:
  - boss
  - rune-admin
  - storage
---

# Storage Management

**Storage Management** is the unified entry for cluster storage, with three tabs:

| Tab | What it manages |
| --- | --- |
| Cluster disks | Disks on nodes and their purpose (system / data / warmup) |
| External storage | Storage system instances deployed in the cluster (storage-class apps) |
| Storage classes | StorageClasses available in the cluster |

![Storage Management cluster disks: Create storage cluster button and Cluster disks / External storage / Storage classes tabs at the top; per-node table lists disk count, system, data and warmup disks plus overall usage](/assets/screenshots/boss/rune-storage-01.webp)

## How to open it

Click **AI Platform** → **Cluster Management** → open a cluster → **Storage Management** under **Operations Management** on the left.

## Cluster disks

Shows per-node disks and overall usage:

| Column | Meaning |
| --- | --- |
| Node | Node name and IP; expand to see every disk on that node |
| Disks / System / Data / Warmup | Disk count and counts per purpose on this node |
| Overall usage | Capacity usage bar and used / total capacity |

Expanding a node shows each disk's device, interface type, mount point, purpose, total / used / available capacity and usage rate.

Click a disk's **purpose** to set it to:

| Purpose | Meaning |
| --- | --- |
| System disk | Recorded as system disk; if it was a warmup disk, warmup stops selecting it |
| Data disk | Recorded as data disk; same warmup effect |
| Warmup disk | [Data Warmup](/boss/rune-admin/warmup) may write, rebuild or clean warmup copies on it; existing data may be overwritten or lost |
| Other | No longer used as warmup disk |

:::warning Confirm no important data before marking a warmup disk
Warmup tasks use it as local cache storage and may overwrite existing data. If disk registration changed before saving, refresh and retry.
:::

## External storage

Lists storage instances deployed under the **storage** category (name, version, status, created time) and allows **Create storage cluster**, edit and delete. New instances may show syncing briefly before running; come here when no storage component is available while creating a volume.

![Storage Management external storage: storage instances deployed in the cluster (name, version, status, created time); Create storage cluster at the top right](/assets/screenshots/boss/rune-storage-02.webp)

## Storage classes

Lists cluster StorageClasses: name, storage type, provisioner, capacity, config, public flag and more, used by tenants when creating volumes.

![Storage Management storage classes: StorageClasses available in the cluster with name, storage type, provisioner, capacity and public flag](/assets/screenshots/boss/rune-storage-03.webp)

## Troubleshooting

| Symptom | Likely cause | What to do |
| --- | --- | --- |
| A node is skipped by warmup | Node has no warmup disk | Mark a data disk as warmup under **Cluster disks** |
| Changing disk purpose reports changed registration | Page data is stale | Refresh and retry |
| No options when creating a volume | No external storage or storage class | Deploy a storage component under **External storage** |
| Old Storage Cluster page missing | Merged into Storage Management | Cluster → Storage Management → **External storage** |

## Related

- [Data Warmup](/boss/rune-admin/warmup)
- [System Apps](/boss/rune-admin/systems)
- [Access Management](/boss/rune-admin/access)
