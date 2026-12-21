import type { DocsSidebarSection } from '../../toc';

// ----------------------------------------------------------------------
// Categories mirror the real BOSS top navigation and each area's sidebar
// groups (packages/shared/src/routes/navs/boss/boss.tsx + locales/langs/*/navbar.json).
// Order follows the BOSS top bar: Home → AI Platform → Moha Hub → Model Gateway →
// Account Center / System Management → Platform → Platform Alerts
// (Billing Center is its own docs section).
// Same conventions as 10.rune/toc.ts: subheader is the product group label,
// nested groups are written as "Product · Group", landing pages come first,
// each section has at least one product-bearing item, and every top-level
// item carries a unique icon within its section.
// ----------------------------------------------------------------------

export const BOSS_SIDEBAR_SECTIONS: DocsSidebarSection[] = [
  {
    subheader: 'BOSS Operations Platform',
    items: [
      {
        title: 'Overview',
        path: '/boss',
        icon: 'ic-params',
        deepMatch: false,
        product: 'boss',
      },
      {
        title: 'Home',
        path: '/boss/dashboard',
        icon: 'ic-dashboard',
      },
    ],
  },
  {
    subheader: 'AI Platform',
    items: [
      {
        title: 'AI Platform Administration',
        path: '/boss/rune-admin',
        icon: 'ic-tour',
        deepMatch: false,
        product: 'boss',
      },
      { title: 'Cluster Management', path: '/boss/rune-admin/clusters', icon: 'ic-subpaths' },
      { title: 'Tenant Clusters', path: '/boss/rune-admin/tenant-clusters', icon: 'ic-dashboard' },
      { title: 'Applications', path: '/boss/rune-admin/applications', icon: 'ic-label' },
    ],
  },
  {
    subheader: 'AI Platform · Cluster Status',
    items: [
      {
        title: 'Cluster Status',
        path: '/boss/rune-admin/cluster-overview',
        icon: 'ic-tour',
        product: 'boss',
      },
      { title: 'Node Status', path: '/boss/rune-admin/node-status', icon: 'ic-dashboard' },
      {
        title: 'Accelerator Status',
        path: '/boss/rune-admin/accelerator-status',
        icon: 'ic-product',
      },
      {
        title: 'Dynamic Dashboard',
        path: '/boss/rune-admin/dynamic-dashboard',
        icon: 'ic-analytics',
      },
    ],
  },
  {
    subheader: 'AI Platform · Resource Management',
    items: [
      {
        title: 'Resource Pool',
        path: '/boss/rune-admin/resource-pools',
        icon: 'ic-folder',
        product: 'boss',
      },
      { title: 'Resource Flavors', path: '/boss/rune-admin/flavors', icon: 'ic-params' },
      { title: 'Tenant Resources', path: '/boss/rune-admin/tenants', icon: 'ic-invoice' },
      {
        title: 'Resource Approvals',
        path: '/boss/rune-admin/resource-approvals',
        icon: 'ic-order',
      },
    ],
  },
  {
    subheader: 'AI Platform · Operations Management',
    items: [
      { title: 'Workloads', path: '/boss/rune-admin/resources', icon: 'ic-job', product: 'boss' },
      { title: 'Access Management', path: '/boss/rune-admin/access', icon: 'ic-external' },
      { title: 'Storage Management', path: '/boss/rune-admin/storage-cluster', icon: 'ic-folder' },
      { title: 'Data Warmup', path: '/boss/rune-admin/warmup', icon: 'ic-ecommerce' },
      { title: 'System Apps', path: '/boss/rune-admin/systems', icon: 'ic-product' },
      { title: 'Scheduling', path: '/boss/rune-admin/scheduling', icon: 'ic-kanban' },
      { title: 'Scheduler Management', path: '/boss/rune-admin/schedulers', icon: 'ic-menu-item' },
      { title: 'Log Management', path: '/boss/rune-admin/logs', icon: 'ic-file' },
      { title: 'Alerts', path: '/boss/rune-admin/alerts', icon: 'ic-invoice' },
    ],
  },
  {
    subheader: 'Moha Hub',
    items: [
      {
        title: 'Repository Overview',
        path: '/boss/moha-admin',
        icon: 'ic-course',
        deepMatch: false,
        product: 'boss',
      },
      { title: 'Models', path: '/boss/moha-admin/models', icon: 'ic-product' },
      { title: 'Datasets', path: '/boss/moha-admin/datasets', icon: 'ic-folder' },
      { title: 'Images', path: '/boss/moha-admin/images', icon: 'ic-menu-item' },
      { title: 'Spaces', path: '/boss/moha-admin/spaces', icon: 'ic-subpaths' },
    ],
  },
  {
    subheader: 'Moha Hub · Data Sync',
    items: [
      {
        title: 'Mirror Site',
        path: '/boss/moha-admin/mirrors',
        icon: 'ic-external',
        product: 'boss',
      },
    ],
  },
  {
    subheader: 'Moha Hub · Security Audit',
    items: [
      { title: 'Audit Logs', path: '/boss/moha-admin/audit', icon: 'ic-file', product: 'boss' },
    ],
  },
  {
    subheader: 'Moha Hub · System Settings',
    items: [
      {
        title: 'Image Push',
        path: '/boss/moha-admin/image-push',
        icon: 'ic-label',
        product: 'boss',
      },
      { title: 'Space Access', path: '/boss/moha-admin/space-access', icon: 'ic-lock' },
      { title: 'Announcements', path: '/boss/moha-admin/announcements', icon: 'ic-mail' },
      { title: 'Banners', path: '/boss/moha-admin/banners', icon: 'ic-blog' },
    ],
  },
  {
    subheader: 'Model Gateway',
    items: [
      {
        title: 'Gateway Overview',
        path: '/boss/gateway',
        icon: 'ic-blog',
        deepMatch: false,
        product: 'boss',
      },
      { title: 'Performance Dashboard', path: '/boss/gateway/operations', icon: 'ic-analytics' },
      {
        title: 'Operations Dashboard',
        path: '/boss/gateway/operations-dashboard',
        icon: 'ic-dashboard',
      },
      {
        title: 'Channel Dashboard',
        path: '/boss/gateway/channel-dashboard',
        icon: 'ic-subpaths',
      },
    ],
  },
  {
    subheader: 'Model Gateway · Model Services',
    items: [
      {
        title: 'Channel Management',
        path: '/boss/gateway/channels',
        icon: 'ic-external',
        product: 'boss',
      },
      { title: 'Model Configuration', path: '/boss/gateway/model-metadata', icon: 'ic-product' },
      { title: 'Rate Plans', path: '/boss/gateway/rate-plans', icon: 'ic-invoice' },
      { title: 'Tenant Billing', path: '/boss/gateway/billing-accounts', icon: 'ic-banking' },
      { title: 'Plan Management', path: '/boss/gateway/billing-plans', icon: 'ic-ecommerce' },
      { title: 'Subscriptions', path: '/boss/gateway/billing-subscriptions', icon: 'ic-calendar' },
      { title: 'Pricing Exceptions', path: '/boss/gateway/usage-events', icon: 'ic-kanban' },
      { title: 'Quota Plans', path: '/boss/gateway/quota-plans', icon: 'ic-params' },
    ],
  },
  {
    subheader: 'Model Gateway · User Management',
    items: [
      { title: 'API Keys', path: '/boss/gateway/api-keys', icon: 'ic-lock', product: 'boss' },
      { title: 'Call Logs', path: '/boss/gateway/audit', icon: 'ic-file' },
    ],
  },
  {
    subheader: 'Model Gateway · Security Services',
    items: [
      {
        title: 'Sensitive Words',
        path: '/boss/gateway/moderation-lexicon',
        icon: 'ic-label',
        product: 'boss',
      },
      { title: 'Moderation Policies', path: '/boss/gateway/moderation-policies', icon: 'ic-job' },
      { title: 'Hit Records', path: '/boss/gateway/sensitive-hits', icon: 'ic-order' },
    ],
  },
  {
    subheader: 'Model Gateway · Platform Settings',
    items: [
      {
        title: 'Gateway Configuration',
        path: '/boss/gateway/config',
        icon: 'ic-menu-item',
        product: 'boss',
      },
      { title: 'Currency Configuration', path: '/boss/gateway/currency-settings', icon: 'ic-tour' },
    ],
  },
  {
    subheader: 'Account Center',
    items: [
      {
        title: 'Account Center Overview',
        path: '/boss/iam',
        icon: 'ic-lock',
        deepMatch: false,
        product: 'boss',
        children: [
          { title: 'User Management', path: '/boss/iam/users' },
          { title: 'Tenant Management', path: '/boss/iam/tenants' },
        ],
      },
    ],
  },
  {
    subheader: 'System Management',
    items: [
      {
        title: 'Authentication Policy',
        path: '/boss/iam/authentication-policy',
        icon: 'ic-lock',
        product: 'boss',
      },
      {
        title: 'Third-party Authentication',
        path: '/boss/iam/identity-providers',
        icon: 'ic-external',
      },
      { title: 'Email Providers', path: '/boss/iam/email-providers', icon: 'ic-mail' },
      { title: 'SMS Providers', path: '/boss/iam/sms-providers', icon: 'ic-chat' },
    ],
  },
  {
    subheader: 'Platform',
    items: [
      {
        title: 'Platform Overview',
        path: '/boss/settings',
        icon: 'ic-params',
        deepMatch: false,
        product: 'boss',
      },
      { title: 'System Members', path: '/boss/settings/members', icon: 'ic-user' },
      { title: 'Platform Settings', path: '/boss/settings/platform', icon: 'ic-menu-item' },
      { title: 'AI Platform Settings', path: '/boss/settings/rune', icon: 'ic-tour' },
      { title: 'Moha Hub Settings', path: '/boss/settings/moha', icon: 'ic-course' },
      { title: 'Gateway Settings', path: '/boss/settings/chatapp', icon: 'ic-blog' },
      { title: 'License', path: '/boss/settings/license', icon: 'ic-lock' },
      { title: 'Platform Audit', path: '/boss/settings/platform-audit', icon: 'ic-file' },
      { title: 'Digital Twin', path: '/boss/digital-twin', icon: 'ic-subpaths' },
    ],
  },
  {
    subheader: 'Platform Alerts',
    items: [
      {
        title: 'Platform Alerts Overview',
        path: '/boss/settings/alerts',
        icon: 'ic-analytics',
        product: 'boss',
      },
      { title: 'Alert Rules', path: '/boss/settings/alert-rules', icon: 'ic-invoice' },
      { title: 'Alert History', path: '/boss/settings/alert-history', icon: 'ic-order' },
      { title: 'Alert Channels', path: '/boss/settings/alert-channels', icon: 'ic-mail' },
    ],
  },
];
