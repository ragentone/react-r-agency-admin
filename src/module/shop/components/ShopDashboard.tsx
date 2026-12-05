import { useNavigate } from '@tanstack/react-router';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { AdminPanel } from '../../admin/ui/AdminPanel';
import {
  ADMIN_SHOP_CATEGORIES_ROUTE,
  ADMIN_SHOP_ITEMS_ROUTE,
  ADMIN_SHOP_REFERENCES_ROUTE,
  ADMIN_SHOP_REQUESTS_ROUTE,
} from '../const';
import { useShopDashboard } from '../hooks/use.shop.dashboard';
import { formatPublishAt } from '../item.form';
import { openItemJump } from '../shop.jump';
import { ShopLoadState } from './ShopLoadState';
import { ShopRow } from './ShopRow';

/** Open tasks and the next dates of the shop. Each row opens the page where it is handled. */
export const ShopDashboard: React.FC = () => {
  const { t, i18n } = useTranslation('shop');
  const navigate = useNavigate();
  const { data, error, retry } = useShopDashboard();

  if (!data) {
    return (
      <AdminPanel title={t('dashboard.title')} flush={true}>
        <ShopLoadState error={error} onRetry={retry} />
      </AdminPanel>
    );
  }

  const tasks = [
    { key: 'drafts', count: data.drafts, to: ADMIN_SHOP_ITEMS_ROUTE },
    { key: 'withoutPrice', count: data.withoutPrice, to: ADMIN_SHOP_ITEMS_ROUTE },
    { key: 'withoutImage', count: data.withoutImage, to: ADMIN_SHOP_ITEMS_ROUTE },
    { key: 'withoutCategory', count: data.withoutCategory, to: ADMIN_SHOP_ITEMS_ROUTE },
    { key: 'withoutChannel', count: data.withoutChannel, to: ADMIN_SHOP_ITEMS_ROUTE },
    { key: 'referencesInactive', count: data.referencesInactive, to: ADMIN_SHOP_REFERENCES_ROUTE },
    { key: 'requestsNew', count: data.requestsNew, to: ADMIN_SHOP_REQUESTS_ROUTE },
    { key: 'categoriesInactive', count: data.categoriesInactive, to: ADMIN_SHOP_CATEGORIES_ROUTE },
  ];

  return (
    <>
      <AdminPanel
        title={t('dashboard.title')}
        description={t('dashboard.stats', { total: data.total, active: data.active })}
        flush={true}
      >
        {tasks.map(task => (
          <ShopRow
            key={task.key}
            title={t(`dashboard.tasks.${task.key}`)}
            value={
              task.count > 0 ? t('dashboard.open', { count: task.count }) : t('dashboard.done')
            }
            onClick={() => void navigate({ to: task.to })}
          />
        ))}
      </AdminPanel>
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
    </>
  );
};
