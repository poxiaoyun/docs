---
title: My Applications
updated: '2026-12-21'
description: 'Manage your tenant-owned application packages: create apps, upload versions, request publication, and track installs and downloads.'
tags:
  - rune
  - console
  - application
---

# My Applications

**My Applications** is the tenant's own application package catalog. Built-in templates live in the [App Market](/rune/console/app-market); packaging, uploading and publishing your team's apps happens here.

:::tip How it differs from the App Market

- **App Market** / template selection: pick a ready-made template and **deploy** it as an instance.
- **My Applications**: manage your tenant's application packages and versions; after verification and publication they show up in the App Market.

:::

![My Applications list: three guide cards for packaging, uploading for review and deploying apps, followed by category/sort filters and columns for name, tenant, latest public version, category, visibility, recommendation score and created time](/assets/screenshots/rune/my-applications-01.webp)

## Before you start

- Entry: console left menu **Home → My Applications** (path `…/my-applications`).
- Permissions: **tenant administrators** can create, edit and delete apps and upload versions; other members can only browse the tenant's catalog.
- The list is read per **tenant** and does not change when you switch region/workspace.

## Page layout

Three guide cards at the top: **Make a package / Upload for review / Deploy**, followed by the application list:

| Column | Meaning |
| --- | --- |
| Name | Application name (`tenant/application ID`); click to open details |
| Tenant | Tenant owning the application |
| Latest public version | Current publicly available version and Chart version |
| Category | Inference / fine-tuning / development / experiment / evaluation / labeling / database / application / system / storage |
| Visibility | Public / internal / private |
| Recommendation score | Market recommendation ranking score |
| Created at | When the application was created |

Filter by **category**, sort by **time / recommendation**, and search by keyword. Administrators see **Create application** at the top right.

## Create an application

1. Click **Create application**.
2. Fill in **Application ID** (immutable after creation; later Chart package names must match it), **Name**, **Category**, **Market category** and **Description**.
3. Save, open the application detail, and upload an **application package** (`.tgz` Chart archive) in the versions area.

## Versions, verification and publication

Each version corresponds to one Chart upload and shows:

| Field | Meaning |
| --- | --- |
| Chart version / App version | Chart version and template version |
| Visibility | Who can see this version |
| Verification | Pending / checking / passed / failed / error |
| Publication state | Whether public access is requested or under review |

Common actions:

- **Verify / Re-verify**: trigger or rerun artifact verification;
- **Request publication / Withdraw publication / Unpublish**: control whether the version enters the public catalog; only versions with public visibility and a passed artifact verification enter it;
- **Deprecate / Undeprecate**: deprecated versions show a reason in the market and deploy pages but remain deployable;
- **Delete version**: permanent and unrecoverable.

Administrators can also manage **icon, cover and screenshots** plus recommendation slots; changes take effect immediately. The list and detail show **install count / download count** (one counter: how many times the app was downloaded or installed).

## Deploy and share

- Pick a version in the application detail and click **Deploy**; the matching deployment page opens with the template and version preselected.
- Once public, every platform user can find and install the app in the App Market; keep visibility internal/private for tenant-only use.

## Troubleshooting

| Symptom | Likely cause | What to do |
| --- | --- | --- |
| No "Create application" button | You are not a tenant administrator | Ask a tenant administrator |
| Version upload fails | Chart name differs from the application ID, or wrong archive format | Upload a `.tgz` whose Chart name equals the ID |
| Verification fails | Artifact check did not pass | Read the failure reason, re-upload and re-verify |
| Not visible in the market after publishing | App/version visibility is not public, or verification has not passed | Check visibility and verification on both app and version |

## Related

- [App Market](/rune/console/app-market)
- [Application Containers](/rune/console/app)
- [Create a Workload](/rune/guide/workloads)
