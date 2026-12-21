---
title: Performance Dashboard
updated: '2026-12-21'
description: 'The gateway performance dashboard: request rate, success rate, TTFT, error breakdown, tool calls, middleware and runtime resources.'
tags:
  - boss
  - gateway
---

# Performance Dashboard

The Performance Dashboard watches **how the gateway itself performs**: request throughput, success rate, time to first token, where errors occur, and whether Redis, the database or async queues are under pressure. Unlike the [Operations Dashboard](/boss/gateway/operations-dashboard), which tracks usage and revenue, this page tracks system performance.

![Performance Dashboard: time range and auto refresh at the top, followed by RPM / TPM / TCM / success rate / TTFT P95 / sensitive-word hits / in-flight requests cards, then latency, requests and error rate, token and tool-call trends](/assets/screenshots/boss/gateway-operations-01.webp)

## How to open it

Click **Model Gateway** in the top navigation, then **Performance Dashboard** under the **Model Gateway** group on the left.

## Time range and refresh

- Ranges: **Last 1 hour / 6 hours / 24 hours / 7 days / Custom**, up to 7 days.
- **Auto refresh** at the top right supports 10s / 30s / 1m; you can also refresh manually.

## Top metrics

| Metric | Definition |
| --- | --- |
| RPM | Requests completed in the last minute (in-flight excluded) |
| TPM | Output tokens in the last minute |
| Success rate | Last 5 minutes: successful / (completed − cancelled) |
| TTFT P95 | First-token latency P95 in the last 5 minutes, streaming requests only |
| Sensitive-word hits | Hits in the last minute |
| In-flight requests | Requests currently being processed |
| TCM | Tool calls per minute |

## Traffic, latency and errors

- **Requests and error rate / traffic**: request rate and error rate over time;
- **Latency**: end-to-end P95 and time to first token;
- **Tokens**: input tokens and output tokens;
- **Error breakdown**: upstream failures, client errors, upstream rate limits and gateway rate limits — tells you which stage failed;
- **Upstream providers**: requests and P95 latency per provider.

## Tool calls and middleware

- **Tool call trend**: tool usage by type, helping spot tool-call bottlenecks;
- **Middleware**: Redis (memory, connections, cache hit rate, cache P95, limiter P95), database (active connections, total open connections, SQL P95), async queue backlog trend;
- **Runtime resources**: gateway CPU usage / cores, memory usage / working set.

When there is no data the page shows "No data" rather than zero.

## Troubleshooting

| Symptom | Likely cause | What to do |
| --- | --- | --- |
| Metric cards show no data | No gateway traffic in range or missing collection | Widen the range and check monitoring |
| Success rate drops while upstream looks fine | Error breakdown is dominated by client errors or gateway limits | Read the error breakdown first |
| TTFT high but total latency moderate | Slow first token or streaming-only TTFT scope | Evaluate with the streaming-only TTFT definition |
| Middleware curves look sparse | Downsampling alignment | Expected |

## Related

- [Operations Dashboard](/boss/gateway/operations-dashboard)
- [Channel Dashboard](/boss/gateway/channel-dashboard)
- [Gateway Configuration](/boss/gateway/config)
- [Channel Management](/boss/gateway/channels)
