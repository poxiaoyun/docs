---
title: 'Select / Register Tenant'
updated: '2026-12-21'
description: How to choose a company space after signing in, and how to create a new tenant for yourself.
---

# Select / Register Tenant

A tenant is **a company's isolated account space on the platform**. One company's members, data, computing power, and quota
all live in the same tenant, and different tenants cannot see each other's things. After signing in you must pick a tenant
before you can start working.

:::tip A comparison
Picture the platform as an office building and a tenant as one company in it. You can belong to several companies
(own several tenants) at the same time; after signing in you first choose which one to enter today, then start working.
:::

## Before you start

- Sign in first. If you have no account, see [Registration](/account/auth/register).
- If the dropdown is empty, create a tenant yourself (below) or ask an administrator to add you to theirs.

## When you see this page

- After signing in, when you have several enabled companies.
- With one enabled company the platform enters the portal console directly and skips this page; with none it returns to the portal home.
- To change company while inside the platform, click your avatar → **Switch Tenant** at the bottom of the drawer.

## Choosing an existing tenant

1. The page title is **Hi {your display name}, select your company**, with a note showing how many company accounts your sign-in method is linked to, plus a **Recently used** group.
2. Select the company you want from the list.
3. After confirming you enter the portal console full page, then open AI Platform, Moha Hub and other products for that company as needed.

:::tip A single tenant enters automatically
If your account belongs to only one tenant, this page is skipped and you may barely notice it.
:::

![Tenant selection page: a card with the greeting and "Please select your tenant or create a new one", then the tenant dropdown and Enter Platform button, then the create-tenant entry and sign-out link](/assets/screenshots/account/select-tenant-01.webp)

## About disabled companies

Some companies carry a red **Disable** label. They cannot be entered right now:

- they are sorted to the bottom of the list;
- they cannot be selected, so they cannot be entered.

If a tenant you need is disabled, contact your platform administrator.

## Creating a new tenant

If you have no tenant yet, or want a company space of your own:

1. On the company selection page, click **Create company**.
2. The page is titled **Create Tenant** with the description **Create a tenant for yourself**.
3. Fill in the three fields below; all three are required.
4. Click **Create Tenant**. The button briefly shows **Creating account...**.
5. When it succeeds you enter the portal console.

| Field | How to fill it in |
| --- | --- |
| **Name** | The tenant's name, for example your company or team name |
| **Email** | A contact email address; must be a valid address |
| **Mobile Number** | A contact mobile number; must be a valid number |

:::warning Creation does not enter the tenant
The page only offers an **Enter Platform** link; it does not redirect by itself. Until you click it you stay on the create page.
:::

If you change your mind, click **Select tenant / Select company** at the bottom of the page to go back.

:::info You administer the tenant you create
Whoever creates a tenant becomes its **Administrator** and can then manage members and quotas inside it.
:::

## Signing out

At the bottom of the tenant selection page, click **Sign out** to sign out of the current account and return to the sign-in page.

## Related

- [Login](/account/auth/login)
- [Tenant Management](/account/iam/tenant)
- [Roles and Permissions](/account/auth/roles)
