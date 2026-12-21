import type { DocsSidebarSection } from '../../toc';

// ----------------------------------------------------------------------
// 分类口径 = 控制台自己的分组（navbar.json 真源文案）：
//   首页（空间概览 / 我的应用）
//   算力服务（推理服务 / 应用容器 / 批量推理）
//   模型开发（开发服务 / 训练与微调 / 模型评测 / 指标服务）
//   数据服务（数据标注 / 文件存储）
//   实用工具（我的预设 / 日志服务）
// 告警入口在顶栏铃铛里，不在侧边栏；归到可观测性分组。
// 租户管理分组承载算力集群与管理页，路径保持 /rune/console/* 不变。
// ----------------------------------------------------------------------

export const RUNE_SIDEBAR_SECTIONS: DocsSidebarSection[] = [
  {
    subheader: 'Rune 智算平台',
    items: [
      {
        title: '产品概览',
        path: '/rune',
        icon: 'ic-tour',
        deepMatch: false,
        product: 'rune',
      },
      {
        title: '开始使用',
        path: '/rune/guide',
        icon: 'ic-analytics',
        product: 'rune',
        children: [
          { title: '环境准备', path: '/rune/guide/prerequisites' },
          { title: '创建工作负载', path: '/rune/guide/workloads' },
          { title: '推理托管', path: '/rune/guide/inference' },
        ],
      },
    ],
  },
  {
    // 控制台第一组：首页（空间概览 / 我的应用）
    subheader: 'Rune 控制台',
    items: [
      {
        title: '控制台概览',
        path: '/rune/console',
        icon: 'ic-dashboard',
        deepMatch: false,
        product: 'rune',
      },
      { title: '空间概览', path: '/rune/console/dashboard', icon: 'ic-kanban' },
      { title: '我的应用', path: '/rune/console/my-applications', icon: 'ic-product' },
      { title: '应用市场', path: '/rune/console/app-market', icon: 'ic-ecommerce' },
    ],
  },
  {
    // 控制台第二组：算力服务
    subheader: 'Rune 控制台 · 算力服务',
    items: [
      { title: '推理服务', path: '/rune/console/inference', icon: 'ic-chat', product: 'rune' },
      { title: '应用容器', path: '/rune/console/app', icon: 'ic-subpaths' },
      { title: '批量推理', path: '/rune/console/batch-inference', icon: 'ic-order' },
    ],
  },
  {
    // 控制台第三组：模型开发
    subheader: 'Rune 控制台 · 模型开发',
    items: [
      { title: '开发服务', path: '/rune/console/devenv', icon: 'ic-external', product: 'rune' },
      { title: '训练与微调', path: '/rune/console/finetune', icon: 'ic-job' },
      { title: '模型评测', path: '/rune/console/evaluation', icon: 'ic-order' },
      { title: '指标服务', path: '/rune/console/experiment', icon: 'ic-analytics' },
    ],
  },
  {
    // 控制台第四组：数据服务
    subheader: 'Rune 控制台 · 数据服务',
    items: [
      { title: '数据标注', path: '/rune/console/labeling', icon: 'ic-label', product: 'rune' },
      { title: '文件存储', path: '/rune/console/storage', icon: 'ic-folder' },
    ],
  },
  {
    // 控制台第五组：实用工具
    subheader: 'Rune 控制台 · 实用工具',
    items: [
      { title: '我的预设', path: '/rune/resources/presets', icon: 'ic-params', product: 'rune' },
      { title: '日志服务', path: '/rune/console/logging', icon: 'ic-file' },
    ],
  },
  {
    // 顶栏铃铛里的告警，归到可观测性分组
    subheader: 'Rune 控制台 · 可观测性',
    items: [{ title: '告警', path: '/rune/console/alerting', icon: 'ic-invoice', product: 'rune' }],
  },
  {
    // 租户管理：算力集群（原「租户集群」）+ 配额、资源规格、工作空间
    subheader: 'Rune 控制台 · 租户管理',
    items: [
      {
        title: '算力集群',
        path: '/rune/console/tenant-clusters',
        icon: 'ic-dashboard',
        product: 'rune',
      },
      {
        title: '资源与配额概览',
        path: '/rune/resources',
        icon: 'ic-file',
        deepMatch: false,
      },
      { title: '配额', path: '/rune/console/quota', icon: 'ic-invoice' },
      { title: '资源规格', path: '/rune/console/flavor', icon: 'ic-subpaths' },
      { title: '工作空间', path: '/rune/console/workspace', icon: 'ic-menu-item' },
    ],
  },
];
