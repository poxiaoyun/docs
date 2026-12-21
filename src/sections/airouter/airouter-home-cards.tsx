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

const AIROUTER_HOME_CONTENT = {
  cn: {
    quickStartTitle: '快速开始',
    quickStartDescription: '快速了解聚合网关，从第一次对话到把模型接给程序调用',
    featuresTitle: '核心功能',
    featuresDescription: '挑模型、看用量、买套餐、查账单，常用入口都在这里',
    quickStartCards: [
      {
        title: '第一次对话',
        description: '挑一个模型，在模型体验里发出第一条消息，确认用量与扣费',
        href: '/airouter/experience',
        icon: 'solar:chat-round-dots-bold',
        color: '#7635DC',
      },
      {
        title: '创建 API 密钥',
        description: '给程序调用准备身份凭证；模型体验也需要至少一把密钥',
        href: '/airouter/token',
        icon: 'solar:shield-keyhole-bold-duotone',
        color: '#00A76F',
      },
    ] satisfies QuickStartCard[],
    categoryCards: [
      {
        title: '模型广场',
        subtitle: 'Marketplace',
        description: '查看可用模型、上下文长度与能力，并查看调用示例。',
        href: '/airouter/marketplace',
        color: '#1877F2',
      },
      {
        title: '模型对比',
        subtitle: 'Compare',
        description: '同一个问题问两个模型，横向比较回答质量与速度。',
        href: '/airouter/compare',
        color: '#7635DC',
      },
      {
        title: '调用分析',
        subtitle: 'Usage',
        description: '看调用次数、Token 消耗、费用与成功率，定位异常调用。',
        href: '/airouter/usage-statistics',
        color: '#00A76F',
      },
      {
        title: '价格',
        subtitle: 'Prices',
        description: '查当前账户在费率方案里的模型单价，算清每次调用的成本。',
        href: '/airouter/prices',
        color: '#FFAB00',
      },
      {
        title: '订阅',
        subtitle: 'Subscriptions',
        description: '选购套餐，用点数抵扣模型调用费用。',
        href: '/airouter/subscribe',
        color: '#FF5630',
      },
      {
        title: '账户',
        subtitle: 'Account',
        description: '看余额、当前套餐与套餐用量，翻充值和消费流水。',
        href: '/airouter/billing',
        color: '#1877F2',
      },
      {
        title: 'API 文档',
        subtitle: 'API Docs',
        description: '把模型接给程序调用的接口清单与鉴权写法。',
        href: '/airouter/api-docs',
        color: '#00A76F',
      },
    ] satisfies CategoryCard[],
  },
  en: {
    quickStartTitle: 'Quick Start',
    quickStartDescription: 'Get familiar with AIRouter — from your first chat to calling models from code.',
    featuresTitle: 'Core Features',
    featuresDescription: 'Pick models, track usage, buy plans, and check bills — all in one place.',
    quickStartCards: [
      {
        title: 'First Chat',
        description: 'Pick a model, send your first message in Model Playground, and check usage and cost.',
        href: '/airouter/experience',
        icon: 'solar:chat-round-dots-bold',
        color: '#7635DC',
      },
      {
        title: 'Create an API Key',
        description: 'Create a credential for programmatic calls; Model Playground also needs at least one key.',
        href: '/airouter/token',
        icon: 'solar:shield-keyhole-bold-duotone',
        color: '#00A76F',
      },
    ] satisfies QuickStartCard[],
    categoryCards: [
      {
        title: 'Model Marketplace',
        subtitle: 'Marketplace',
        description: 'Browse available models, context lengths, and capabilities, with call examples.',
        href: '/airouter/marketplace',
        color: '#1877F2',
      },
      {
        title: 'Model Compare',
        subtitle: 'Compare',
        description: 'Ask two models the same question and compare answer quality and speed.',
        href: '/airouter/compare',
        color: '#7635DC',
      },
      {
        title: 'Usage Analytics',
        subtitle: 'Usage',
        description: 'Track calls, tokens, cost, and success rate to spot abnormal usage.',
        href: '/airouter/usage-statistics',
        color: '#00A76F',
      },
      {
        title: 'Prices',
        subtitle: 'Prices',
        description: 'Check your account’s model rates under the active pricing plan.',
        href: '/airouter/prices',
        color: '#FFAB00',
      },
      {
        title: 'Subscriptions',
        subtitle: 'Subscriptions',
        description: 'Buy a plan and use its credits to offset model call charges.',
        href: '/airouter/subscribe',
        color: '#FF5630',
      },
      {
        title: 'Account',
        subtitle: 'Account',
        description: 'View balance, current plan and quota, plus recharge and spending history.',
        href: '/airouter/billing',
        color: '#1877F2',
      },
      {
        title: 'API Docs',
        subtitle: 'API Docs',
        description: 'Endpoint list and authentication guide for calling models from code.',
        href: '/airouter/api-docs',
        color: '#00A76F',
      },
    ] satisfies CategoryCard[],
  },
} as const;

// ----------------------------------------------------------------------

export function AirouterHomeCards({ sx, ...other }: BoxProps) {
  const { i18n } = useTranslation();
  const content = i18n.language.startsWith('en') ? AIROUTER_HOME_CONTENT.en : AIROUTER_HOME_CONTENT.cn;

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
