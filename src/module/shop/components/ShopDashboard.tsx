import { useNavigate } from '@tanstack/react-router';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { AdminPanel } from '../../admin/ui/AdminPanel';
import { ADMIN_SHOP_ITEMS_ROUTE } from '../const';
import { useShopDashboard } from '../hooks/use.shop.dashboard';
import { formatPublishAt } from '../item.form';
import { openItemJump } from '../shop.jump';
import { ShopLoadState } from './ShopLoadState';
import { ShopRow } from './ShopRow';

/** Next publish and hide dates of the articles. Each row opens the article. */
export const ShopDashboard: React.FC = () => {
  const { t, i18n } = useTranslation('shop');
  const navigate = useNavigate();
  const { data, error, retry } = useShopDashboard();

  if (!data) {
    return (
      <AdminPanel title={t('dashboard.schedule.title')} flush={true}>
        <ShopLoadState error={error} onRetry={retry} />
      </AdminPanel>
    );
  }

  return (
    <AdminPanel title={t('dashboard.schedule.title')} flush={true}>
      {data.schedule.length === 0 && (
        <p className="p-4 text-caption text-muted-foreground">{t('dashboard.schedule.empty')}</p>
      )}
      {data.schedule.map(entry => (
        <ShopRow
          key={`${entry.kind}-${entry.id}`}
          title={entry.title}
          value={`${t(`dashboard.schedule.${entry.kind}`)} · ${formatPublishAt(entry.at, i18n.language)}`}
          onClick={() => openItemJump(entry, () => void navigate({ to: ADMIN_SHOP_ITEMS_ROUTE }))}
        />
      ))}
    </AdminPanel>
  );
};
