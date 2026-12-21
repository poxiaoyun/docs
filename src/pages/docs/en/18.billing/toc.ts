import type { DocsSidebarSection } from '../../toc';

// ----------------------------------------------------------------------
// Categories mirror the real Billing Center navigation on both surfaces:
//   tenant side: Home / Expenses (My Subscriptions, Purchase Orders, Bill Details,
//     Fund Flows) / Cost (Cost Overview, Cost Analysis)
//   BOSS side: Operations Console (Operations Overview, Tenant Accounts);
//     Product Catalog (Catalog & Pricing)
// Same conventions as 10.rune/toc.ts: subheader is the product group label,
// landing page first, each section has at least one product-bearing item,
// and every top-level item carries an icon.
// ----------------------------------------------------------------------

export const BILLING_SIDEBAR_SECTIONS: DocsSidebarSection[] = [
  {
    subheader: 'Billing Center',
    items: [
      {
        title: 'Billing Center Overview',
        path: '/billing',
        icon: 'ic-banking',
        deepMatch: false,
        product: 'billing',
      },
      {
        title: 'Home',
        path: '/billing/account',
        icon: 'ic-dashboard',
      },
    ],
  },
  {
    subheader: 'Expenses',
    items: [
      {
        title: 'My Subscriptions',
        path: '/billing/subscriptions',
        icon: 'ic-calendar',
        product: 'billing',
      },
      {
        title: 'Purchase Orders',
        path: '/billing/orders',
        icon: 'ic-order',
      },
      {
        title: 'Bill Details',
        path: '/billing/bills',
        icon: 'ic-file',
      },
      {
        title: 'Fund Flows',
        path: '/billing/transactions',
        icon: 'ic-banking',
      },
    ],
  },
  {
    subheader: 'Cost',
    items: [
      {
        title: 'Cost Overview',
        path: '/billing/cost-overview',
        icon: 'ic-analytics',
        product: 'billing',
      },
      {
        title: 'Cost Analysis',
        path: '/billing/cost-analysis',
        icon: 'ic-tour',
      },
    ],
  },
  {
    subheader: 'Operations Console',
    items: [
      {
        title: 'Operations Overview',
        path: '/billing/admin',
        icon: 'ic-dashboard',
        product: 'billing',
      },
      {
        title: 'Tenant Accounts',
        path: '/billing/admin-tenants',
        icon: 'ic-user',
      },
    ],
  },
  {
    subheader: 'Product Catalog',
    items: [
      {
        title: 'Catalog & Pricing',
        path: '/billing/admin-catalog',
        icon: 'ic-product',
        product: 'billing',
      },
    ],
  },
];
