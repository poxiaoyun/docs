---
title: Data Labeling
updated: '2026-12-21'
description: 'Create data labeling instances in the Rune console: import data, run labeling tasks and export results.'
tags:
  - rune
  - console
---

# Data Labeling

**Data Labeling** is an instance category under the console's **Data Services** group. It hands raw data to a labeling tool: import samples, annotate them (bounding boxes, classification or transcription) following a template, then export results back to a dataset.

## Before you start

- Role: your tenant role must be **Administrator** or **Developer**, otherwise the Data Labeling menu is hidden.
- Context: select **region** and **workspace** at the top left first.
- Templates: the cluster's application catalog must contain templates in the **Labeling** category.

## Where to find it

1. Open the **Data Services** group in the left menu.
2. Click **Data Labeling** to open the instance list.

Three guide cards at the top:

| Card | Meaning |
| --- | --- |
| Data import | Import samples from a dataset or files into the labeling project |
| Labeling task | Annotate samples with boxes, classes or transcripts; progress lives in the project |
| Data export | Export annotated results back to datasets for reuse |

![Data Labeling list: three guide cards at the top (data import / labeling tasks / data export), followed by the Create Data Labeling button, search box and instance list](/assets/screenshots/rune/labeling-01.webp)

## Create a labeling instance

1. Click **Create data labeling** at the top right.
2. Pick a labeling template and version, then click **Deploy**.
3. Fill in basic information and template parameters (for example dataset source, labeling template, output path).
4. Submit and wait in the **Data Labeling** list until the instance is ready.

## List and detail

Columns include **Name / Application / Replicas / CPU / Memory / Accelerators / Access / Status / Created at**; the **Access** column offers Web and SSH shortcuts. Before any instance exists the list shows "No data" while the three guide cards stay visible to explain the flow.

Click an instance for the shared detail tabs: **Overview / Resources / Monitoring / Logs / Events / Alerts**, with **Actions** at the top right for edit, start/stop, scale, save as preset and delete.

| Common status | Meaning |
| --- | --- |
| Pending | Queued or pulling image |
| Running / Healthy | Ready for labeling work |
| Paused | Manually stopped |
| Failed | Check the **Logs** tab for the error |

## Troubleshooting

| Symptom | Likely cause | What to do |
| --- | --- | --- |
| No labeling templates when creating | Cluster catalog has no template in this category | Ask an administrator to confirm templates and categories |
| Labeling page will not open | Instance not ready yet | Wait for Running, then click Web in **Access** |
| Samples missing after import | Wrong data path or dataset | Check data source parameters |

## Related

- [File Storage](/rune/console/storage)
- [My Applications](/rune/console/my-applications)
- [Alerts](/rune/console/alerting)
