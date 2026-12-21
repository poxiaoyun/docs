---
title: 'Cluster Management'
updated: '2026-10-21'
description: 'Connect a Kubernetes cluster to the platform: fill in kubeconfig, test the connection, publish it, and confirm its nodes are up.'
---

# Cluster

A cluster (think of a data-centre building) is where the platform's compute comes from. One cluster contains many machines (nodes), and each machine may hold several accelerator cards. Your first job is to connect this "building" to the platform, so that the platform knows about it and can hand its resources to users.

By the end of this page you will be able to: connect a new cluster, test whether the connection works, publish it for tenants, and confirm that all its nodes have come up.

:::tip Three words to keep straight

- **Cluster** ≈ a data-centre building.
- **Node** ≈ one server in that building.
- **Accelerator (GPU / NPU)** ≈ the "engine" inside a server that does the AI maths.

:::

## Before you start

- You need a **system administrator** account.
- Prepare the **kubeconfig** of the target cluster (the "key ring" file used to connect to it — see below).
- Confirm that the platform network can reach the cluster API address (usually `https://<cluster-address>:6443`).

## Reading the cluster list

Click **AI Platform** in the top navigation bar, then click **Cluster** under the **AI Platform** group in the left sidebar. The list has these columns:

| Column | Meaning |
| --- | --- |
| Name | Click the cluster name to open its details; the description sits underneath the name |
| Version | The Kubernetes version of the target cluster; shows `-` when it cannot be read |
| Publish Status | Published / Unpublished; only **published** clusters are visible to tenants |
| Connect Status | Whether the platform can reach the cluster |
| Created At | When the cluster was connected to the platform |

The actions on each row:

| Action | Meaning |
| --- | --- |
| Terminal | Open the cluster's web terminal and run `kubectl` commands directly |
| Publish / Unpublish | Toggle whether tenants can see the cluster; a confirmation dialog appears |
| Edit | Open the edit page |
| Delete | Delete the cluster; a confirmation dialog appears |

![Cluster management list: name, version, publish state, connection state and creation time](/assets/screenshots/boss/cluster-list-01.webp)

Only two clusters here, but all five columns matter: **Publish state** is published or unpublished (whether tenants may use it) and **Connection state** is connected or not (whether the platform can reach it). Beijing A reads "unpublished + connected" — onboarded but not yet opened to tenants, exactly what a fresh cluster looks like.

## Connect a new cluster

1. Click **AI Platform** in the top navigation bar, then click **Cluster** under the **AI Platform** group in the left sidebar.
2. Click **Create Cluster** in the top-right corner.
3. Fill in the **Cluster Configuration** card in order:

| Field | What to fill in | Notes |
| --- | --- | --- |
| Name | For example `prod-gpu-01` | Fill in the name first and the ID below it is generated automatically; the ID can also be edited by hand, and **cannot be changed after creation** |
| Description | For example "Production GPU room, zone A" | Optional, for your own reference |
| kubeconfig | Paste the kubeconfig contents of the target cluster | Required; the format is shown below |

4. When the fields are filled in, click **Test Connection** to confirm the platform can reach the cluster.
5. Once the connection is fine, click **Confirm** to finish connecting it.

:::warning kubeconfig is a high-privilege key

kubeconfig contains the credentials for reaching that cluster. Create a dedicated service account for the platform and grant it only the permissions the platform needs — do not reuse a cluster administrator's personal credentials.

:::

The two possible test results:

- Success: a **Connection successful** message appears at the top of the form, together with the detected cluster version.
- Failure: the reason appears at the top of the form; check the address, certificate or network as suggested and try again.

:::info The connection test only exists inside the form

There is **no** "Test Connection" in the action column of the list — it only appears in the create and edit forms. In addition, the **Test Connection** button only becomes clickable once both **Name** and **kubeconfig** are filled in.

:::

![The Create cluster form: name, ID, description, kubeconfig, and a connection test button](/assets/screenshots/boss/cluster-create-01.webp)

Four fields, of which **kubeconfig** is a required block of YAML. Press **Test connection** first to prove the credentials work, then **Confirm**. Leaving **ID** empty generates one from the name.

### Where to get the kubeconfig

kubeconfig is the configuration file used to connect to a cluster and is normally provided by the cluster administrator. On a machine that can reach the cluster, run the command below and copy the whole output:

```bash
kubectl config view --raw
```

It looks like this (the `server`, certificate and key are replaced by real values):

```yaml
apiVersion: v1
kind: Config
clusters:
  - cluster:
      server: https://your-k8s-api-server:6443
      certificate-authority-data: <base64-ca>
    name: my-cluster
contexts:
  - context:
      cluster: my-cluster
      user: admin
    name: my-context
current-context: my-context
users:
  - name: admin
    user:
      client-certificate-data: <base64-cert>
      client-key-data: <base64-key>
```

## Publish / unpublish a cluster

**Publish Status** decides whether tenants can see and use the cluster:

| Action | Effect |
| --- | --- |
| Publish | The cluster becomes visible to tenants and can be used for resource allocation and deployment |
| Unpublish | Hidden from tenants and no new instances can be deployed; **instances that are already deployed are unaffected** |

## Run commands in the web terminal

Click **Terminal** in the list's action column to open a web terminal that is already connected to the target cluster, where you can type `kubectl` directly:

```bash
kubectl get nodes
kubectl get pods -A
kubectl top nodes
```

:::warning The terminal has very high privileges

The web terminal has cluster administrator privileges. Operate with care and avoid running destructive commands on production clusters.

:::

## After connecting: confirm the nodes have come up

Once the cluster is connected, the platform starts taking over its machines. Follow the steps below to confirm they are all recognised:

1. Click the cluster name to open its detail page.
2. In the left-hand **Operations Management** group, click **Workloads** and switch to the **Node** tab, then check machine by machine that they are all listed.
3. To see the CPU and memory load of each machine, click **Node Status**; to see the accelerator cards, click **Accelerator Status**.

> If not all nodes appear, first check whether the account in the kubeconfig may read nodes, and whether the cluster itself is healthy.

## Sub-pages inside a cluster

After opening a cluster, the left-hand sub-menu is split into three groups:

| Group | Sub-pages |
| --- | --- |
| Cluster Status | Cluster Status, Node Status, Accelerator Status |
| Resource Management | Resource Pool, Flavor, Tenant Resources |
| Operations Management | Workloads, Storage Cluster, System Apps, Scheduling, Scheduler Management, Log Management, Alerts |

Among them:

- **Cluster Status** shows the cluster-wide baseline dashboards; **Node Status** looks at machines and **Accelerator Status** looks at cards — see [Node Status](/boss/rune-admin/node-status) and [Accelerator Status](/boss/rune-admin/accelerator-status).
- **Resource Pool / Flavor / Tenant Resources** are where resources are allocated — see [Resource Pools](/boss/rune-admin/resource-pools), [Flavors](/boss/rune-admin/flavors) and [Tenant Resources](/boss/rune-admin/tenants).
- **Workloads** browses the cluster's resources by object type — see [Workloads](/boss/rune-admin/resources).
- **Storage Cluster** and **System Apps** are both one-click entries for deploying storage and middleware — see [Storage Cluster](/boss/rune-admin/storage-cluster) and [System Apps](/boss/rune-admin/systems).
- **Scheduling** shows where workloads are stuck and **Scheduler Management** changes the policy — see [Scheduling](/boss/rune-admin/scheduling) and [Scheduler Management](/boss/rune-admin/schedulers).
- **Log Management** queries logs and **Alerts** configures alert rules — see [Log Management](/boss/rune-admin/logs) and [Alerts](/boss/rune-admin/alerts).

![The Tenant Resources sub-page inside a cluster: quota type, model, resource pool and used / total, per tenant](/assets/screenshots/boss/cluster-quotas-01.webp)

This cluster-side view slices quotas **by tenant**: the same data is organised by cluster under **Tenant Resources** and by tenant under **Tenant Clusters**. `tenant-4k70tg` shows a CPU quota of `0 / 4`, meaning nothing consumed yet.

## Confirming the result

- The new cluster appears in the list, **Connect Status** shows Connected, and **Publish Status** shows Published if you published it.
- Inside the cluster details, **Workloads → Node** lists that cluster's machines.

## Common questions

| What you see | Likely cause | What to do |
| --- | --- | --- |
| Test Connection fails | Wrong address, certificate or network | Check that the kubeconfig is complete and that the platform can reach the cluster API |
| There is no Test Connection in the list | It only exists in the form | Open the create or edit page and test there |
| The ID cannot be changed while editing | The ID is immutable once created | If it really must change, delete the cluster and connect it again |
| Tenants cannot see the cluster | The cluster is not published | Click **Publish** in the list and confirm |

## Related

- [Cluster Status](/boss/rune-admin/cluster-overview)
- [Node Status](/boss/rune-admin/node-status)
- [Accelerator Status](/boss/rune-admin/accelerator-status)
- [Resource Pools](/boss/rune-admin/resource-pools)
