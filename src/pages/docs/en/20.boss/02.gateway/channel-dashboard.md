---
title: Channel Dashboard
updated: '2026-12-21'
description: 'Inspect channel health, traffic shares, latency and fallback flows, and test whether channels are reachable.'
tags:
  - boss
  - gateway
---

# Channel Dashboard

The Channel Dashboard lays out every **channel** behind the gateway: who is healthy, how traffic is distributed, where fallbacks flow, whether session affinity is on, and whether a channel can actually connect.

![Channel Dashboard: overview/channel details switch, time range and auto refresh at the top; cards for total, active, abnormal, idle/disabled channels, current routing policy, session affinity and target model; below are load balancing and affinity/fallback flow](/assets/screenshots/boss/gateway-channel-dashboard-01.webp)

## How to open it

Click **Model Gateway** in the top navigation, then **Channel Dashboard** under the **Model Gateway** group on the left.

## Top overview

| Card | Meaning |
| --- | --- |
| Total channels | Every channel registered in the control plane |
| Healthy channels | Enabled, had requests in the last 5 minutes, and upstream error rate below 10% |
| Abnormal channels | Circuit-open/cooling, half-open probing, or error rate ≥ 10% in the last 5 minutes |
| Idle / disabled | Idle channels without recent traffic plus disabled channels |

The active routing strategy and **session affinity** state appear in the load-balancing card header; without real traffic the page shows configured theoretical weights.

## Target model and load balancing

Pick a **target model** (with several active channels). The **Channel load balancing** card shows each candidate channel's expected share, actual share and delta; **Session affinity and fallback flows** shows the affinity source distribution (explicit session header, body `session_id`, `prompt_cache_key`, Claude session identifier, long-context prefix fingerprint, or none) and channel-to-channel fallback flows.

The **Channel details** table shows: channel, connection status (Active / Degraded / Circuit open / Half-open probe / Idle / Disabled / Unknown), weight / priority, requests / RPM, success rate, latency P95 / TTFT, tokens (in / out), fallback (out / in). Search by channel name or provider and filter by status.

## Test connection

- Row **Test connection**: probes whether the channel's upstream is reachable and how many models it returns;
- **Batch connection test** at the top: probes all filtered channels sequentially and reports healthy / abnormal counts.

:::info No realtime charts? Check monitoring first
When the page cannot reach the Prometheus data source it only shows channel configuration, theoretical weights and breaker state. Realtime traffic and latency curves require working monitoring collection.
:::

## Troubleshooting

| Symptom | Likely cause | What to do |
| --- | --- | --- |
| No realtime curves | Prometheus not configured or unavailable | Check monitoring collection as prompted |
| Channel shows Idle | No model routes traffic to it | Check enabled state, model names and routing strategy |
| Actual share far from expected | Low traffic or frequent fallbacks | Read fallback flows and affinity distribution |
| Test connection fails | Upstream URL, key or network problem | Verify endpoint and key in [Channel Management](/boss/gateway/channels) |

## Related

- [Channel Management](/boss/gateway/channels)
- [Gateway Configuration](/boss/gateway/config)
- [Performance Dashboard](/boss/gateway/operations)
- [Operations Dashboard](/boss/gateway/operations-dashboard)
