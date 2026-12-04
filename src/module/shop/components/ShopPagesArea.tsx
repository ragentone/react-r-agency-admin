import { Badge } from '@ui/shad-cn/components/badge.tsx';
import { ChevronRight } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { AdminPage } from '../../admin/ui/AdminPage';
import { AdminPanel } from '../../admin/ui/AdminPanel';
import { useShopPages } from '../hooks/use.shop.pages';
import type { ShopPageKey } from '../page.api';
import { ShopLoadState } from './ShopLoadState';
import { ShopPageDrawer } from './ShopPageDrawer';
import { ShopSwitchRow } from './ShopSwitchRow';

/* Without these two a public shop is not allowed in Germany. */
const REQUIRED: ShopPageKey[] = ['imprint', 'privacy'];

export const ShopPagesArea: React.FC = () => {
  const { t } = useTranslation('shop');
  const admin = useShopPages();
  const [edit, setEdit] = useState<{ pageKey: ShopPageKey; open: boolean; key: number } | null>(
    null
  );
  const data = admin.data;

  if (!data) {
    return (
      <AdminPage slot="admin-shop-pages">
        <AdminPanel flush={true}>
          <ShopLoadState error={admin.error} onRetry={admin.retry} />
        </AdminPanel>
      </AdminPage>
    );
  }

  const content = (key: ShopPageKey) => data.pages.find(page => page.key === key)?.content ?? '';
  const missing = REQUIRED.filter(key => !content(key));

  return (
    <AdminPage slot="admin-shop-pages">
      <AdminPanel title={t('pages.seo')}>
        <ShopSwitchRow
          label={t('pages.indexing')}
          hint={t('pages.indexingHint')}
          checked={data.indexing}
          disabled={admin.saving}
          onChange={value =>
            void admin.setIndexing(value).then(result => {
              if (!result.ok) toast.error(t(result.error ?? 'error.unknown'));
            })
          }
        />
        {data.indexing && missing.length > 0 && (
          <p role="alert" className="pt-2 text-caption text-destructive">
            {t('pages.missing', { pages: missing.map(key => t(`pages.keys.${key}`)).join(', ') })}
          </p>
        )}
      </AdminPanel>
      <AdminPanel title={t('pages.legal')} flush={true}>
        {data.pages.map(page => (
          <button
            key={page.key}
            type="button"
            onClick={() =>
              setEdit(previous => ({
                pageKey: page.key,
                open: true,
                key: (previous?.key ?? 0) + 1,
              }))
            }
            className="flex min-h-14 w-full items-center gap-3 border-b border-border/50 px-4 text-left transition-colors hover:bg-accent/50 focus-visible:bg-accent focus-visible:outline-none"
          >
            <span className="min-w-0 flex-1 truncate text-body font-bold">
              {t(`pages.keys.${page.key}`)}
            </span>
            <Badge variant={page.content ? 'default' : 'secondary'}>
              {t(page.content ? 'pages.filled' : 'pages.empty')}
            </Badge>
            <ChevronRight className="size-4 text-muted-foreground" aria-hidden />
          </button>
        ))}
        <p className="px-4 py-3 text-caption text-muted-foreground">{t('pages.hint')}</p>
      </AdminPanel>
      {edit && (
        <ShopPageDrawer
          key={edit.key}
          admin={admin}
          pageKey={edit.pageKey}
          content={content(edit.pageKey)}
          open={edit.open}
          onOpenChange={open => setEdit(previous => previous && { ...previous, open })}
        />
      )}
    </AdminPage>
  );
};
