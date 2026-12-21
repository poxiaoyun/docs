import type { DocsSidebarSection } from '../../toc';

// ----------------------------------------------------------------------
// 分类口径 = 结算中心（Billing）两个面的真实导航：
//   租户侧（费用中心）：首页 / 费用（我的订阅、订购订单、账单明细、资金流水）/ 成本（成本总览、成本分析）
//   BOSS 侧（运营控制台）：运营总览、租户账户；商品目录：商品与定价
// 入口由 XiaoShi-Rune-Consumer 的 apps/billing 与 shared/routes/links/billing 决定。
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
        title: '账户首页',
        path: '/billing/account',
        icon: 'ic-dashboard',
      },
      {
        title: '我的订阅与订单',
        path: '/billing/subscriptions-orders',
        icon: 'ic-calendar',
      },
      {
        title: '账单与资金流水',
        path: '/billing/bills-transactions',
        icon: 'ic-invoice',
      },
      {
        title: '成本总览与分析',
        path: '/billing/costs',
        icon: 'ic-analytics',
      },
    ],
  },
  {
    subheader: '运营控制台',
    items: [
      {
        title: '运营总览与租户账户',
        path: '/billing/admin',
        icon: 'ic-params',
        product: 'billing',
      },
      {
        title: '商品与定价',
        path: '/billing/admin-catalog',
        icon: 'ic-product',
      },
    ],
  },
];
