import type { BoxProps } from '@mui/material/Box';
import type { IconifyName } from 'src/components/iconify/register-icons';

import { useTranslation } from 'react-i18next';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Typography from '@mui/material/Typography';
import { alpha, useTheme } from '@mui/material/styles';

import { RouterLink } from 'src/routes/components';

import { useLangHref } from 'src/utils/doc-lang';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

type QuickStartCard = {
  title: string;
  description: string;
  href: string;
  icon?: IconifyName;
  color?: string;
};

type CategoryCard = {
  title: string;
  subtitle: string;
  description: string;
  href: string;
  color?: string;
};

const BILLING_HOME_CONTENT = {
  cn: {
    quickStartTitle: '快速开始',
    quickStartDescription: '快速了解结算中心，分清租户侧费用中心与 BOSS 运营控制台两个入口',
    featuresTitle: '核心功能',
    featuresDescription: '账户、订阅、账单到成本分析，以及管理员的运营与定价入口',
    quickStartCards: [
      {
        title: '结算中心概览',
        description: '先看两个入口与侧边栏的区别，再决定从哪一侧开始',
        href: '/billing',
        icon: 'solar:notebook-bold-duotone',
        color: '#1877F2',
      },
      {
        title: '首页（资金账户）',
        description: '看余额、可用余额与本月消费，确认账户是否已开通金融功能',
        href: '/billing/account',
        icon: 'solar:wad-of-money-bold',
        color: '#00A76F',
      },
    ] satisfies QuickStartCard[],
    categoryCards: [
      {
        title: '我的订阅',
        subtitle: 'Subscriptions',
        description: '看已买的服务权益、到期时间与自动续费状态。',
        href: '/billing/subscriptions',
        color: '#7635DC',
      },
      {
        title: '订购订单',
        subtitle: 'Orders',
        description: '查每一次购买动作生成的订单、支付状态与购买明细。',
        href: '/billing/orders',
        color: '#1877F2',
      },
      {
        title: '账单明细',
        subtitle: 'Bills',
        description: '按计费周期归集的用量与费用记录，逐笔对账。',
        href: '/billing/bills',
        color: '#00A76F',
      },
      {
        title: '资金流水',
        subtitle: 'Transactions',
        description: '每一笔充值、扣费、退款与调整的明细，可按月度汇总。',
        href: '/billing/transactions',
        color: '#FFAB00',
      },
      {
        title: '成本总览',
        subtitle: 'Cost Overview',
        description: '看消费趋势与费用构成，掌握整体成本走向。',
        href: '/billing/cost-overview',
        color: '#FF5630',
      },
      {
        title: '成本分析',
        subtitle: 'Cost Analysis',
        description: '按时间、服务、区域、工作空间、成员等维度拆分成本。',
        href: '/billing/cost-analysis',
        color: '#7635DC',
      },
      {
        title: '运营总览',
        subtitle: 'Admin',
        description: '平台管理员视角：全平台消费、充值与租户账户。',
        href: '/billing/admin',
        color: '#1877F2',
      },
      {
        title: '租户账户',
        subtitle: 'Tenants',
        description: '为租户开户、充值，查看各租户的余额与账单。',
        href: '/billing/admin-tenants',
        color: '#00A76F',
      },
      {
        title: '商品与定价',
        subtitle: 'Catalog',
        description: '维护服务、产品、SKU、计量项、价格规则与售卖方案。',
        href: '/billing/admin-catalog',
        color: '#FFAB00',
      },
    ] satisfies CategoryCard[],
  },
  en: {
    quickStartTitle: 'Quick Start',
    quickStartDescription: 'Learn the two entry points of Billing: tenant-side Cost Center and BOSS admin console.',
    featuresTitle: 'Core Features',
    featuresDescription: 'Accounts, subscriptions, bills, cost analysis, and admin pricing tools.',
    quickStartCards: [
      {
        title: 'Billing Overview',
        description: 'Compare the two entry points and sidebars before you start.',
        href: '/billing',
        icon: 'solar:notebook-bold-duotone',
        color: '#1877F2',
      },
      {
        title: 'Account',
        description: 'Check balance, available funds, and monthly spend; confirm financial features are enabled.',
        href: '/billing/account',
        icon: 'solar:wad-of-money-bold',
        color: '#00A76F',
      },
    ] satisfies QuickStartCard[],
    categoryCards: [
      {
        title: 'Subscriptions',
        subtitle: 'Subscriptions',
        description: 'View purchased entitlements, expiry dates, and auto-renewal status.',
        href: '/billing/subscriptions',
        color: '#7635DC',
      },
      {
        title: 'Orders',
        subtitle: 'Orders',
        description: 'Track each purchase order, payment status, and line items.',
        href: '/billing/orders',
        color: '#1877F2',
      },
      {
        title: 'Bills',
        subtitle: 'Bills',
        description: 'Usage and charges grouped by billing cycle for reconciliation.',
        href: '/billing/bills',
        color: '#00A76F',
      },
      {
        title: 'Transactions',
        subtitle: 'Transactions',
        description: 'Every recharge, charge, refund, and adjustment, with monthly summaries.',
        href: '/billing/transactions',
        color: '#FFAB00',
      },
      {
        title: 'Cost Overview',
        subtitle: 'Cost Overview',
        description: 'Spending trends and cost composition at a glance.',
        href: '/billing/cost-overview',
        color: '#FF5630',
      },
      {
        title: 'Cost Analysis',
        subtitle: 'Cost Analysis',
        description: 'Break down cost by time, service, region, workspace, and member.',
        href: '/billing/cost-analysis',
        color: '#7635DC',
      },
      {
        title: 'Admin Overview',
        subtitle: 'Admin',
        description: 'Platform-wide spending, recharges, and tenant accounts for admins.',
        href: '/billing/admin',
        color: '#1877F2',
      },
      {
        title: 'Tenant Accounts',
        subtitle: 'Tenants',
        description: 'Open and recharge tenant accounts, and inspect balances and bills.',
        href: '/billing/admin-tenants',
        color: '#00A76F',
      },
      {
        title: 'Catalog & Pricing',
        subtitle: 'Catalog',
        description: 'Manage services, products, SKUs, metering items, price rules, and plans.',
        href: '/billing/admin-catalog',
        color: '#FFAB00',
      },
    ] satisfies CategoryCard[],
  },
} as const;

// ----------------------------------------------------------------------

export function BillingHomeCards({ sx, ...other }: BoxProps) {
  const { i18n } = useTranslation();
  const content = i18n.language.startsWith('en') ? BILLING_HOME_CONTENT.en : BILLING_HOME_CONTENT.cn;

  return (
    <Box sx={{ py: 3, ...sx }} {...other}>
      <Box sx={{ mb: 6 }}>
        <Typography variant="h4" sx={{ mb: 1, fontWeight: 600 }}>
          {content.quickStartTitle}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          {content.quickStartDescription}
        </Typography>
        <Box
          sx={{
            display: 'grid',
            gap: 2,
            gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' },
          }}
        >
          {content.quickStartCards.map((card) => (
            <QuickStartCard key={card.title} card={card} />
          ))}
        </Box>
      </Box>

      <Box>
        <Typography variant="h4" sx={{ mb: 1, fontWeight: 600 }}>
          {content.featuresTitle}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          {content.featuresDescription}
        </Typography>
        <Box
          sx={{
            display: 'grid',
            gap: 2,
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
          }}
        >
          {content.categoryCards.map((card) => (
            <CategoryCard key={card.title} card={card} />
          ))}
        </Box>
      </Box>
    </Box>
  );
}

// ----------------------------------------------------------------------

function QuickStartCard({ card }: { card: QuickStartCard }) {
  const theme = useTheme();
  const langHref = useLangHref();

  return (
    <Card
      component={RouterLink}
      href={langHref(card.href)}
      sx={{
        p: 3,
        height: '100%',
        display: 'flex',
        gap: 2,
        textDecoration: 'none',
        transition: theme.transitions.create(['box-shadow', 'transform']),
        '&:hover': { boxShadow: theme.customShadows.z8, transform: 'translateY(-4px)' },
      }}
    >
      <Box
        sx={{
          width: 48,
          height: 48,
          flexShrink: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: 1.5,
          bgcolor: alpha(card.color || theme.palette.primary.main, 0.08),
        }}
      >
        <Iconify
          icon={card.icon || 'solar:file-text-bold'}
          width={28}
          sx={{ color: card.color || theme.palette.primary.main }}
        />
      </Box>
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            {card.title}
          </Typography>
          <Iconify icon="eva:arrow-forward-fill" width={16} />
        </Box>
        <Typography variant="body2" color="text.secondary">
          {card.description}
        </Typography>
      </Box>
    </Card>
  );
}

// ----------------------------------------------------------------------

function CategoryCard({ card }: { card: CategoryCard }) {
  const theme = useTheme();
  const langHref = useLangHref();

  return (
    <Card
      component={RouterLink}
      href={langHref(card.href)}
      sx={{
        p: 3,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        textDecoration: 'none',
        bgcolor: alpha(card.color || theme.palette.primary.main, 0.04),
        border: `1px solid ${alpha(card.color || theme.palette.primary.main, 0.08)}`,
        transition: theme.transitions.create(['box-shadow', 'transform', 'bgcolor']),
        '&:hover': {
          boxShadow: theme.customShadows.z8,
          transform: 'translateY(-4px)',
          bgcolor: alpha(card.color || theme.palette.primary.main, 0.08),
        },
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          {card.title}
        </Typography>
        <Iconify icon="eva:arrow-forward-fill" width={16} />
      </Box>
      <Typography variant="caption" sx={{ color: card.color, fontWeight: 600, mb: 1 }}>
        {card.subtitle}
      </Typography>
      <Typography variant="body2" color="text.secondary">
        {card.description}
      </Typography>
    </Card>
  );
}
