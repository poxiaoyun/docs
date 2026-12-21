import type { DocsSidebarSection } from '../../toc';

// ----------------------------------------------------------------------
// 分类口径 = 结算中心（Billing）两个面的真实导航：
//   租户侧（费用中心）：首页 / 费用（我的订阅、订购订单、账单明细、资金流水）/
//     成本（成本总览、成本分析）
//   BOSS 侧（运营控制台）：运营总览、租户账户；商品目录：商品与定价
// 标注约定与 10.rune/toc.ts 一致：subheader 取界面分组名，落地页排首位，
// 每个 subheader 至少一个顶层条目带 product，一级条目一律带 icon。
// ----------------------------------------------------------------------

export const BILLING_SIDEBAR_SECTIONS: DocsSidebarSection[] = [
  {
    subheader: '结算中心',
    items: [
      {
        title: '结算中心概览',
        path: '/billing',
        icon: 'ic-banking',
        deepMatch: false,
        product: 'billing',
      },
      {
        title: '首页',
        path: '/billing/account',
        icon: 'ic-dashboard',
      },
    ],
  },
  {
    subheader: '费用',
    items: [
      {
        title: '我的订阅',
        path: '/billing/subscriptions',
        icon: 'ic-calendar',
        product: 'billing',
      },
      {
        title: '订购订单',
        path: '/billing/orders',
        icon: 'ic-order',
      },
      {
        title: '账单明细',
        path: '/billing/bills',
        icon: 'ic-file',
      },
      {
        title: '资金流水',
        path: '/billing/transactions',
        icon: 'ic-banking',
      },
    ],
  },
  {
    subheader: '成本',
    items: [
      {
        title: '成本总览',
        path: '/billing/cost-overview',
        icon: 'ic-analytics',
        product: 'billing',
      },
      {
        title: '成本分析',
        path: '/billing/cost-analysis',
        icon: 'ic-tour',
      },
    ],
  },
  {
    subheader: '运营控制台',
    items: [
      {
        title: '运营总览',
        path: '/billing/admin',
        icon: 'ic-dashboard',
        product: 'billing',
      },
      {
        title: '租户账户',
        path: '/billing/admin-tenants',
        icon: 'ic-user',
      },
    ],
  },
  {
    subheader: '商品目录',
    items: [
      {
        title: '商品与定价',
        path: '/billing/admin-catalog',
        icon: 'ic-product',
        product: 'billing',
      },
    ],
  },
];
