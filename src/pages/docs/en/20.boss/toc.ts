import type { DocsSidebarSection } from '../../toc';

// ----------------------------------------------------------------------
// Categories mirror the real BOSS top navigation and each product's sidebar
// groups (packages/shared/src/routes/navs/boss/boss.tsx + locales/langs/*/navbar.json).
//
// One product = one section: top-level entries are the product's landing page,
// dashboards and frequent pages; second-level menus (for example Model Services
// or Operations Management) collapse into expandable entries (items with children
// toggle on click and open automatically when any child page is active). Order
// follows the BOSS top bar: Home → AI Platform → Moha Hub → Model Gateway →
// Account Center → Platform → Platform Alerts (the Billing Center is its own docs
// section). Same conventions as 10.rune/toc.ts: subheader is the product name,
// landing page first, each section has at least one product-bearing item, and
// every top-level item carries a unique icon within its section.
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
      {
        title: 'Cluster Status',
        path: '/boss/rune-admin/cluster-overview',
        icon: 'ic-analytics',
        children: [
          { title: 'Cluster Overview', path: '/boss/rune-admin/cluster-overview' },
          { title: 'Node Status', path: '/boss/rune-admin/node-status' },
          { title: 'Accelerator Status', path: '/boss/rune-admin/accelerator-status' },
          { title: 'Dynamic Dashboard', path: '/boss/rune-admin/dynamic-dashboard' },
        ],
      },
      {
        title: 'Resource Management',
        path: '/boss/rune-admin/resource-pools',
        icon: 'ic-folder',
        children: [
          { title: 'Resource Pools', path: '/boss/rune-admin/resource-pools' },
          { title: 'Resource Flavors', path: '/boss/rune-admin/flavors' },
          { title: 'Tenant Resources', path: '/boss/rune-admin/tenants' },
          { title: 'Resource Approvals', path: '/boss/rune-admin/resource-approvals' },
        ],
      },
      {
        title: 'Operations Management',
        path: '/boss/rune-admin/resources',
        icon: 'ic-menu-item',
        children: [
          { title: 'Workloads', path: '/boss/rune-admin/resources' },
          { title: 'Access Management', path: '/boss/rune-admin/access' },
          { title: 'Storage Management', path: '/boss/rune-admin/storage-cluster' },
          { title: 'Data Warmup', path: '/boss/rune-admin/warmup' },
          { title: 'System Apps', path: '/boss/rune-admin/systems' },
          { title: 'Scheduling', path: '/boss/rune-admin/scheduling' },
          { title: 'Scheduler Management', path: '/boss/rune-admin/schedulers' },
          { title: 'Log Management', path: '/boss/rune-admin/logs' },
          { title: 'Alerts', path: '/boss/rune-admin/alerts' },
        ],
      },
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
      {
        title: 'Data Sync',
        path: '/boss/moha-admin/mirrors',
        icon: 'ic-external',
        children: [{ title: 'Mirror Site', path: '/boss/moha-admin/mirrors' }],
      },
      {
        title: 'Security Audit',
        path: '/boss/moha-admin/audit',
        icon: 'ic-file',
        children: [{ title: 'Audit Logs', path: '/boss/moha-admin/audit' }],
      },
      {
        title: 'System Settings',
        path: '/boss/moha-admin/image-push',
        icon: 'ic-params',
        children: [
          { title: 'Image Push', path: '/boss/moha-admin/image-push' },
          { title: 'Space Access', path: '/boss/moha-admin/space-access' },
          { title: 'Announcements', path: '/boss/moha-admin/announcements' },
          { title: 'Banners', path: '/boss/moha-admin/banners' },
        ],
      },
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
      {
        title: 'Model Services',
        path: '/boss/gateway/channels',
        icon: 'ic-ecommerce',
        children: [
          { title: 'Channel Management', path: '/boss/gateway/channels' },
          { title: 'Model Configuration', path: '/boss/gateway/model-metadata' },
          { title: 'Rate Plans', path: '/boss/gateway/rate-plans' },
          { title: 'Tenant Billing', path: '/boss/gateway/billing-accounts' },
          { title: 'Plan Management', path: '/boss/gateway/billing-plans' },
          { title: 'Subscriptions', path: '/boss/gateway/billing-subscriptions' },
          { title: 'Pricing Exceptions', path: '/boss/gateway/usage-events' },
          { title: 'Quota Plans', path: '/boss/gateway/quota-plans' },
        ],
      },
      {
        title: 'User Management',
        path: '/boss/gateway/api-keys',
        icon: 'ic-user',
        children: [
          { title: 'API Keys', path: '/boss/gateway/api-keys' },
          { title: 'Call Logs', path: '/boss/gateway/audit' },
        ],
      },
      {
        title: 'Security Services',
        path: '/boss/gateway/moderation-lexicon',
        icon: 'ic-label',
        children: [
          { title: 'Sensitive Words', path: '/boss/gateway/moderation-lexicon' },
          { title: 'Moderation Policies', path: '/boss/gateway/moderation-policies' },
          { title: 'Hit Records', path: '/boss/gateway/sensitive-hits' },
        ],
      },
      {
        title: 'Platform Settings',
        path: '/boss/gateway/config',
        icon: 'ic-menu-item',
        children: [
          { title: 'Gateway Configuration', path: '/boss/gateway/config' },
          { title: 'Currency Configuration', path: '/boss/gateway/currency-settings' },
        ],
      },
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
      {
        title: 'System Management',
        path: '/boss/iam/authentication-policy',
        icon: 'ic-params',
        children: [
          { title: 'Authentication Policy', path: '/boss/iam/authentication-policy' },
          { title: 'Third-party Authentication', path: '/boss/iam/identity-providers' },
          { title: 'Email Providers', path: '/boss/iam/email-providers' },
          { title: 'SMS Providers', path: '/boss/iam/sms-providers' },
        ],
      },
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
