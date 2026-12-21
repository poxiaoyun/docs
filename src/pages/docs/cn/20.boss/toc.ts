import type { DocsSidebarSection } from '../../toc';

// ----------------------------------------------------------------------
// 分类口径 = BOSS 顶部导航 + 各产品左侧栏的真实分组
// （packages/shared/src/routes/navs/boss/boss.tsx + locales/langs/*/navbar.json）
//
// 一个产品只占一个分组：组内的一级入口是产品首页 / 看板 / 常用页，二级菜单
// （如「模型服务」「运维管理」）收敛为可折叠条目（带 children 的条目点击展开 / 收起，
// 进入任意子页时自动展开）。顺序跟 BOSS 顶部导航一致：
// 首页 → 智算平台 → 魔哈社区 → 大模型网关 → 账户管理 → 平台 → 平台告警
// （费用中心是独立文档分区）。
// 标注约定与 10.rune/toc.ts 一致：subheader 取产品名，落地页排首位，每个 subheader
// 至少一个顶层条目带 product，一级条目一律带 icon 且同分组内不重复。
// ----------------------------------------------------------------------

export const BOSS_SIDEBAR_SECTIONS: DocsSidebarSection[] = [
  {
    subheader: 'BOSS 运营平台',
    items: [
      {
        title: '概览',
        path: '/boss',
        icon: 'ic-params',
        deepMatch: false,
        product: 'boss',
      },
      {
        title: '首页',
        path: '/boss/dashboard',
        icon: 'ic-dashboard',
      },
    ],
  },
  {
    subheader: '智算平台',
    items: [
      {
        title: '智算管理概览',
        path: '/boss/rune-admin',
        icon: 'ic-tour',
        deepMatch: false,
        product: 'boss',
      },
      { title: '集群管理', path: '/boss/rune-admin/clusters', icon: 'ic-subpaths' },
      { title: '租户集群', path: '/boss/rune-admin/tenant-clusters', icon: 'ic-dashboard' },
      { title: '应用', path: '/boss/rune-admin/applications', icon: 'ic-label' },
      {
        title: '集群状态',
        path: '/boss/rune-admin/cluster-overview',
        icon: 'ic-analytics',
        children: [
          { title: '集群信息', path: '/boss/rune-admin/cluster-overview' },
          { title: '节点状态', path: '/boss/rune-admin/node-status' },
          { title: '加速卡信息', path: '/boss/rune-admin/accelerator-status' },
          { title: '动态仪表盘', path: '/boss/rune-admin/dynamic-dashboard' },
        ],
      },
      {
        title: '资源管理',
        path: '/boss/rune-admin/resource-pools',
        icon: 'ic-folder',
        children: [
          { title: '资源池', path: '/boss/rune-admin/resource-pools' },
          { title: '资源规格', path: '/boss/rune-admin/flavors' },
          { title: '租户资源', path: '/boss/rune-admin/tenants' },
          { title: '资源审批', path: '/boss/rune-admin/resource-approvals' },
        ],
      },
      {
        title: '运维管理',
        path: '/boss/rune-admin/resources',
        icon: 'ic-menu-item',
        children: [
          { title: '工作负载', path: '/boss/rune-admin/resources' },
          { title: '访问管理', path: '/boss/rune-admin/access' },
          { title: '存储管理', path: '/boss/rune-admin/storage-cluster' },
          { title: '数据预热', path: '/boss/rune-admin/warmup' },
          { title: '系统应用', path: '/boss/rune-admin/systems' },
          { title: '调度视图', path: '/boss/rune-admin/scheduling' },
          { title: '调度器管理', path: '/boss/rune-admin/schedulers' },
          { title: '日志管理', path: '/boss/rune-admin/logs' },
          { title: '告警', path: '/boss/rune-admin/alerts' },
        ],
      },
    ],
  },
  {
    subheader: '魔哈社区',
    items: [
      {
        title: '仓库概览',
        path: '/boss/moha-admin',
        icon: 'ic-course',
        deepMatch: false,
        product: 'boss',
      },
      { title: '模型库', path: '/boss/moha-admin/models', icon: 'ic-product' },
      { title: '数据集', path: '/boss/moha-admin/datasets', icon: 'ic-folder' },
      { title: '镜像仓库', path: '/boss/moha-admin/images', icon: 'ic-menu-item' },
      { title: '空间', path: '/boss/moha-admin/spaces', icon: 'ic-subpaths' },
      {
        title: '数据同步',
        path: '/boss/moha-admin/mirrors',
        icon: 'ic-external',
        children: [{ title: '镜像站', path: '/boss/moha-admin/mirrors' }],
      },
      {
        title: '安全审计',
        path: '/boss/moha-admin/audit',
        icon: 'ic-file',
        children: [{ title: '审计日志', path: '/boss/moha-admin/audit' }],
      },
      {
        title: '系统设置',
        path: '/boss/moha-admin/image-push',
        icon: 'ic-params',
        children: [
          { title: '镜像推送', path: '/boss/moha-admin/image-push' },
          { title: '魔空间访问', path: '/boss/moha-admin/space-access' },
          { title: '公告', path: '/boss/moha-admin/announcements' },
          { title: '轮播图', path: '/boss/moha-admin/banners' },
        ],
      },
    ],
  },
  {
    subheader: '大模型网关',
    items: [
      {
        title: '网关概览',
        path: '/boss/gateway',
        icon: 'ic-blog',
        deepMatch: false,
        product: 'boss',
      },
      { title: '性能看板', path: '/boss/gateway/operations', icon: 'ic-analytics' },
      {
        title: '运营看板',
        path: '/boss/gateway/operations-dashboard',
        icon: 'ic-dashboard',
      },
      {
        title: '渠道看板',
        path: '/boss/gateway/channel-dashboard',
        icon: 'ic-subpaths',
      },
      {
        title: '模型服务',
        path: '/boss/gateway/channels',
        icon: 'ic-ecommerce',
        children: [
          { title: '渠道管理', path: '/boss/gateway/channels' },
          { title: '模型配置', path: '/boss/gateway/model-metadata' },
          { title: '费率方案', path: '/boss/gateway/rate-plans' },
          { title: '租户计费', path: '/boss/gateway/billing-accounts' },
          { title: '套餐管理', path: '/boss/gateway/billing-plans' },
          { title: '订阅管理', path: '/boss/gateway/billing-subscriptions' },
          { title: '计价异常', path: '/boss/gateway/usage-events' },
          { title: '额度计划', path: '/boss/gateway/quota-plans' },
        ],
      },
      {
        title: '用户管理',
        path: '/boss/gateway/api-keys',
        icon: 'ic-user',
        children: [
          { title: 'API 密钥', path: '/boss/gateway/api-keys' },
          { title: '调用日志', path: '/boss/gateway/audit' },
        ],
      },
      {
        title: '安全服务',
        path: '/boss/gateway/moderation-lexicon',
        icon: 'ic-label',
        children: [
          { title: '敏感词管理', path: '/boss/gateway/moderation-lexicon' },
          { title: '策略管理', path: '/boss/gateway/moderation-policies' },
          { title: '命中记录', path: '/boss/gateway/sensitive-hits' },
        ],
      },
      {
        title: '平台设置',
        path: '/boss/gateway/config',
        icon: 'ic-menu-item',
        children: [
          { title: '网关配置', path: '/boss/gateway/config' },
          { title: '货币配置', path: '/boss/gateway/currency-settings' },
        ],
      },
    ],
  },
  {
    subheader: '账户管理',
    items: [
      {
        title: '账户管理概览',
        path: '/boss/iam',
        icon: 'ic-lock',
        deepMatch: false,
        product: 'boss',
        children: [
          { title: '用户管理', path: '/boss/iam/users' },
          { title: '租户管理', path: '/boss/iam/tenants' },
        ],
      },
      {
        title: '系统管理',
        path: '/boss/iam/authentication-policy',
        icon: 'ic-params',
        children: [
          { title: '认证策略', path: '/boss/iam/authentication-policy' },
          { title: '第三方认证', path: '/boss/iam/identity-providers' },
          { title: '邮件服务', path: '/boss/iam/email-providers' },
          { title: '短信服务', path: '/boss/iam/sms-providers' },
        ],
      },
    ],
  },
  {
    subheader: '平台',
    items: [
      {
        title: '平台概览',
        path: '/boss/settings',
        icon: 'ic-params',
        deepMatch: false,
        product: 'boss',
      },
      { title: '系统成员', path: '/boss/settings/members', icon: 'ic-user' },
      { title: '平台设置', path: '/boss/settings/platform', icon: 'ic-menu-item' },
      { title: '智算平台设置', path: '/boss/settings/rune', icon: 'ic-tour' },
      { title: '魔哈社区设置', path: '/boss/settings/moha', icon: 'ic-course' },
      { title: '聚合网关设置', path: '/boss/settings/chatapp', icon: 'ic-blog' },
      { title: '许可证', path: '/boss/settings/license', icon: 'ic-lock' },
      { title: '平台审计', path: '/boss/settings/platform-audit', icon: 'ic-file' },
      { title: '数字孪生', path: '/boss/digital-twin', icon: 'ic-subpaths' },
    ],
  },
  {
    subheader: '平台告警',
    items: [
      {
        title: '平台告警概览',
        path: '/boss/settings/alerts',
        icon: 'ic-analytics',
        product: 'boss',
      },
      { title: '告警规则', path: '/boss/settings/alert-rules', icon: 'ic-invoice' },
      { title: '告警历史', path: '/boss/settings/alert-history', icon: 'ic-order' },
      { title: '告警渠道', path: '/boss/settings/alert-channels', icon: 'ic-mail' },
    ],
  },
];
