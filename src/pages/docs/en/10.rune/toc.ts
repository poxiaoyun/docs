import type { DocsSidebarSection } from '../../toc';

// ----------------------------------------------------------------------
// Categories mirror the real Rune console sidebar (navbar.json source strings):
//   Home (Workspace overview / My applications)
//   Compute services (Inference, Application containers, Batch inference)
//   Model development (Develop, Fine-tuning, Evaluation, Metrics)
//   Data services (Data labeling, File storage)
//   Utility tools (Instance presets, Logging)
// Alerts live behind the top-bar bell and are grouped under Observability below.
// Tenant management keeps the /rune/console/* paths of Compute clusters and admin pages.
// ----------------------------------------------------------------------

export const RUNE_SIDEBAR_SECTIONS: DocsSidebarSection[] = [
  {
    subheader: 'Rune AI Platform',
    items: [
      {
        title: 'Overview',
        path: '/rune',
        icon: 'ic-tour',
        deepMatch: false,
        product: 'rune',
      },
      {
        title: 'Getting Started',
        path: '/rune/guide',
        icon: 'ic-analytics',
        product: 'rune',
        children: [
          { title: 'Prerequisites', path: '/rune/guide/prerequisites' },
          { title: 'Create Workloads', path: '/rune/guide/workloads' },
          { title: 'Inference Hosting', path: '/rune/guide/inference' },
        ],
      },
    ],
  },
  {
    // First console group: Home (Workspace overview / My applications)
    subheader: 'Rune Console',
    items: [
      {
        title: 'Console Overview',
        path: '/rune/console',
        icon: 'ic-dashboard',
        deepMatch: false,
        product: 'rune',
      },
      { title: 'Workspace Overview', path: '/rune/console/dashboard', icon: 'ic-kanban' },
      { title: 'My Applications', path: '/rune/console/my-applications', icon: 'ic-product' },
      { title: 'App Market', path: '/rune/console/app-market', icon: 'ic-ecommerce' },
    ],
  },
  {
    // Second console group: Compute services
    subheader: 'Rune Console · Compute Services',
    items: [
      {
        title: 'Inference Services',
        path: '/rune/console/inference',
        icon: 'ic-chat',
        product: 'rune',
      },
      { title: 'Application Containers', path: '/rune/console/app', icon: 'ic-subpaths' },
      { title: 'Batch Inference', path: '/rune/console/batch-inference', icon: 'ic-order' },
    ],
  },
  {
    // Third console group: Model development
    subheader: 'Rune Console · Model Development',
    items: [
      {
        title: 'Development Service',
        path: '/rune/console/devenv',
        icon: 'ic-external',
        product: 'rune',
      },
      { title: 'Training & Fine-tuning', path: '/rune/console/finetune', icon: 'ic-job' },
      { title: 'Model Evaluation', path: '/rune/console/evaluation', icon: 'ic-order' },
      { title: 'Metrics Service', path: '/rune/console/experiment', icon: 'ic-analytics' },
    ],
  },
  {
    // Fourth console group: Data services
    subheader: 'Rune Console · Data Services',
    items: [
      { title: 'Data Labeling', path: '/rune/console/labeling', icon: 'ic-label', product: 'rune' },
      { title: 'File Storage', path: '/rune/console/storage', icon: 'ic-folder' },
    ],
  },
  {
    // Fifth console group: Utility tools
    subheader: 'Rune Console · Utility Tools',
    items: [
      {
        title: 'Instance Presets',
        path: '/rune/resources/presets',
        icon: 'ic-params',
        product: 'rune',
      },
      { title: 'Logging Service', path: '/rune/console/logging', icon: 'ic-file' },
    ],
  },
  {
    // Alerts behind the top-bar bell
    subheader: 'Rune Console · Observability',
    items: [
      { title: 'Alerts', path: '/rune/console/alerting', icon: 'ic-invoice', product: 'rune' },
    ],
  },
  {
    // Tenant management: Compute clusters + quotas, resource flavors, workspaces
    subheader: 'Rune Console · Tenant Management',
    items: [
      {
        title: 'Compute Clusters',
        path: '/rune/console/tenant-clusters',
        icon: 'ic-dashboard',
        product: 'rune',
      },
      {
        title: 'Resources & Quotas Overview',
        path: '/rune/resources',
        icon: 'ic-file',
        deepMatch: false,
      },
      { title: 'Quota', path: '/rune/console/quota', icon: 'ic-invoice' },
      { title: 'Resource Flavors', path: '/rune/console/flavor', icon: 'ic-subpaths' },
      { title: 'Workspace Management', path: '/rune/console/workspace', icon: 'ic-menu-item' },
    ],
  },
];
