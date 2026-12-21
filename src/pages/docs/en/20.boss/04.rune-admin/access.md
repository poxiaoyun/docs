---
title: Access Management
updated: '2026-12-21'
description: 'Manage cluster external entries by access mode: IP access (NodePort) and domain access (Ingress), plus node addresses and base domains.'
tags:
  - boss
  - rune-admin
---

# Access Management

Access Management groups cluster external entries by **access mode**: **IP access** (Service NodePort) and **domain access** (Ingress domain). It does not maintain separate network resources; it reorganizes existing Service ports and Ingress domains into lists for administrators to review and configure.

## How to open it

Open a cluster, then click **Access Management** under **Operations Management** on the left. Two tabs appear at the top: **IP Access** and **Domain Access**.

## IP Access (NodePort)

- Lists Service NodePort entries with access address, NodePort, related service and node/namespace info.
- **IP access management** at the top right configures the platform-wide NodePort address declaration — whether node IPs, hostnames, or both are used to generate NodePort addresses:
  - **Use node IP**: generate NodePort addresses from InternalIP / ExternalIP;
  - **Hostname**: optional, used for NodePort addresses (no scheme, port or path);
  - Both may be used independently or together; if no node IP is found the page says so.
- System services may appear as not public; expose entries as guided on the page.

## Domain Access (Ingress)

- Lists Ingress domain, related service and access address.
- **Domain management** at the top right configures the cluster Ingress gateway: **base domains** (multiple, comma separated) and **port mapping** (for example `http:30080,https:30443`).
- You can also inspect or set each entry's access mode (Controller, domain, system service).

:::tip Why a new address does not show immediately
Access addresses are generated from node IP / hostname and base domain settings and need the controller to reconcile. Use refresh on the list after saving.
:::

## Troubleshooting

| Symptom | Likely cause | What to do |
| --- | --- | --- |
| IP access has no address | Node publication not configured, or node lacks InternalIP/ExternalIP | Enable node IP or enter a hostname in **IP access management** |
| Domain access does not open | Base domain or port mapping missing, or DNS not pointing to the entry | Check both in **Domain management** |
| A service is absent | It has no NodePort / Ingress entry | Create the entry for that service first |

## Related

- [Cluster Status](/boss/rune-admin/cluster-overview)
- [System Apps](/boss/rune-admin/systems)
- [Workloads](/boss/rune-admin/resources)
