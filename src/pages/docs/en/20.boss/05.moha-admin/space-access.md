---
title: Space Access
updated: '2026-12-21'
description: 'Configure Moha Space access mode and TLS per cluster: direct domain/IP or apiserver proxy, certificates and scope.'
tags:
  - boss
  - moha
---

# Space Access

**Space Access** configures how Moha Spaces are reached per cluster and whether TLS is enabled. It decides whether a running space is accessed directly by domain/IP or through the apiserver proxy, and whether HTTPS is used.

![Space Access list: per cluster shows cluster name, access mode, Ingress gateway, domain/IP, TLS enabled, TLS certificate and TLS private key](/assets/screenshots/boss/moha-space-access-01.webp)

## How to open it

Switch to **Moha Hub** in the BOSS top navigation → **System Settings** on the left → **Space Access**.

## The list

One row per cluster:

| Column | Meaning |
| --- | --- |
| Cluster name | Cluster owning the configuration |
| Access mode | Domain / IP direct or through apiserver proxy |
| Ingress gateway | IngressClass used for direct mode (shows None in proxy mode) |
| Domain / IP | Base domain or IP used for direct mode |
| TLS enabled | Whether HTTPS is on |
| TLS certificate / private key | Saved certificate and key, with validity status |

## Configure a cluster

Click a cluster row to open the **{{cluster}} space configuration** dialog:

| Field | Notes |
| --- | --- |
| Access mode | **Domain / IP direct** or **Through apiserver proxy**; proxy mode needs a proxy-capable space template |
| Base domain / IP | Base domain or IP for this cluster; domains generate space subdomains and TLS certificates must cover the wildcard; IP uses HTTP NodePort |
| Ingress gateway | IngressClass used for direct domain access; empty uses the template default |
| Enable TLS | Once on, spaces are accessed via HTTPS; certificate and key are required |
| TLS certificate / private key | Paste PEM certificate and key; leave empty to keep saved ones, fill both when replacing |

- Certificate and key must be provided together and are required when TLS is on;
- The list shows certificate valid / expiring / expired;
- **Changes take effect the next time a space starts or restarts**.

:::warning Proxy mode requires template support
With **Through apiserver proxy**, only spaces using a proxy-capable template work through the proxy. Confirm tenant templates before switching.
:::

## Troubleshooting

| Symptom | Likely cause | What to do |
| --- | --- | --- |
| Access mode unchanged after saving | A space is already running | Restart or republish that space |
| TLS requires fields | Certificate or key missing | Fill both PEM values together |
| HTTPS certificate warning | Certificate does not cover space subdomains or expired | Use a valid wildcard certificate |
| Proxy mode will not open | Space template does not support proxy access | Switch to direct mode or another template |

## Related

- [Spaces](/boss/moha-admin/spaces)
- [Image Push](/boss/moha-admin/image-push)
- [Access Management (cluster)](/boss/rune-admin/access)
