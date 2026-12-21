import type { DocsSidebarSection } from '../../toc';

// ----------------------------------------------------------------------
// Mirrors the Billing (结算中心) navigation:
//   Tenant side (Billing Center): Home / Expenses (subscriptions, orders, bills, transactions) / Costs
//   BOSS side (Operations Console): Overview + Tenant Accounts; Product Catalog: Catalog & Pricing
// ----------------------------------------------------------------------

export const BILLING_SIDEBAR_SECTIONS: DocsSidebarSection[] = [
  {
    subheader: 'Billing Center',
    items: [
      {
        title: 'Billing Overview',
        path: '/billing',
        icon: 'ic-banking',
        deepMatch: false,
        product: 'billing',
      },
      {
        title: 'Account Home',
        path: '/billing/account',
        icon: 'ic-dashboard',
      },
      {
        title: 'Subscriptions & Orders',
        path: '/billing/subscriptions-orders',
        icon: 'ic-calendar',
      },
      {
        title: 'Bills & Transactions',
        path: '/billing/bills-transactions',
        icon: 'ic-invoice',
      },
      {
        title: 'Costs Overview & Analysis',
        path: '/billing/costs',
        icon: 'ic-analytics',
      },
    ],
  },
  {
    subheader: 'Operations Console',
    items: [
      {
        title: 'Overview & Tenant Accounts',
        path: '/billing/admin',
        icon: 'ic-params',
        product: 'billing',
      },
      {
        title: 'Catalog & Pricing',
        path: '/billing/admin-catalog',
        icon: 'ic-product',
      },
    ],
  },
];
