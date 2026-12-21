---
title: 'API Key'
updated: '2026-12-21'
description: 'Create and manage API keys on the access keys page: name, expiry, status and deletion, and why a key is shown only once.'
---

# API Key

An API Key is the credential **programs** use. When a script, external tool or your own application calls platform APIs on your behalf, it proves your identity with this key instead of a person typing a password. This page walks through creating and managing API keys on the **Access Keys** page and explains why a key is displayed only once.

:::tip Analogy
An account password is a key for a person; an API key is a door card for a machine. Machines cannot type passwords, so they rely on this card.
:::

![Access Keys page: the API Key block lists existing keys (name, masked key, created at, expiry, status and delete), with the SSH Key block below](/assets/screenshots/account/api-key-01.webp)

## Before you start

- This is your own account setting; any signed-in user can operate it without an extra tenant role.
- Decide which program will use the key; you will paste the key there after creation.
- An account can hold several API keys, each with its own name, expiry and status.

## What the Access Keys page contains

The **Access Keys** page has two blocks:

| Block | Description | Details |
| --- | --- | --- |
| **API Key** | **Used to access services via API.** | This page |
| **SSH Key** | Manages public keys for SSH authentication. | [SSH Key](/account/iam/ssh-key) |

The API Key block has **Create API Key** at the top right and lists your keys: name, masked key hint, created at, expiry and status (Active / Expired).

## Create an API key

1. Click **Create API Key**.
2. Fill in the dialog:

   | Field | What to enter | Notes |
   | --- | --- | --- |
   | Name | For example `CI deploy` | Helps distinguish usage |
   | Expiry | `30 days` / `90 days` / `180 days` / `365 days` / `Custom` | Defaults to 90 days; a custom date must be in the future and at most 365 days away |

3. Click **Create API Key**.
4. On success the dialog shows the full key and warns: **Copy the API key now; it is shown only once!**
5. Copy and store it safely, then click **I have saved it** to close the dialog.

![Create API Key dialog: enter a name and expiry (30 / 90 / 180 / 365 days or custom)](/assets/screenshots/account/api-key-02.webp)

:::warning The key is shown only this once
The full API key appears only at creation. After closing the dialog only a masked hint stays in the list, and it cannot be recovered. If you lose it, delete and recreate.
:::

## Delete an API key

1. Find the key in the list and click **Delete**.
2. Confirm the dialog **Delete API key <name>**; the key stops working immediately.

Deletion is irreversible; programs still using the key begin to fail authentication.

## Troubleshooting

| Symptom | Likely cause | What to do |
| --- | --- | --- |
| Status shows "Expired" | Current time has passed the expiry | Delete it and create a new key |
| Cannot find the full key | Dialog closed; the full value is shown once only | Delete and recreate |
| Custom expiry fails to save | Date is not in the future or exceeds 365 days | Choose a future date within 365 days, or a preset |
| Calls rejected | Key deleted or expired | Check key status and recreate if needed |

## Related

- [Account Security](/account/iam/security)
- [SSH Key](/account/iam/ssh-key)
- [Personal Settings](/account/iam)
- [Multi-Factor Authentication](/account/auth/mfa)
