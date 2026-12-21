---
title: Image Push
updated: '2026-12-21'
description: 'Configure the default visibility of images auto-created for tenants so pushes to the Moha image registry have the right access scope.'
tags:
  - boss
  - moha
---

# Image Push

**Image Push** is a Moha Hub system setting: per-tenant configuration for the default visibility of images auto-created through the container image push flow. The page reuses the tenant management entity and only maintains image push settings.

## How to open it

Switch to the **Moha Hub / Moha Community** area in the BOSS top navigation → **System Settings** group on the left → **Image Push**.

## Settings

| Setting | Meaning |
| --- | --- |
| Image push configuration | Whether and how images are auto-created for this tenant |
| Default visibility of auto-created images | Who can see new images pushed to the Moha image registry |

Default visibility levels:

| Visibility | Meaning |
| --- | --- |
| Private | Only the pusher, tenant administrators and authorized members |
| Internal (tenant) | All members of the current tenant |
| Public | Every user who can access Moha can view and pull |

Changes apply to images auto-created afterwards.

## Troubleshooting

| Symptom | Likely cause | What to do |
| --- | --- | --- |
| Pushed image not visible in the registry | Default visibility is private and the account is not authorized | Change default visibility or ask a tenant admin to authorize |
| Page not found | Not in the Moha Hub area | Switch to Moha Hub at the top, then open **System Settings** |

## Related

- [Images](/boss/moha-admin/images)
- [Mirror Site](/boss/moha-admin/mirrors)
- [Space Access](/boss/moha-admin/space-access)
