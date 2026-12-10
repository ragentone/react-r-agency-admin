import { AdminTabsPage } from '@ui/admin-kit';
import { Button } from '@ui/shad-cn/components/button.tsx';
import { Skeleton } from '@ui/shad-cn/components/skeleton.tsx';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { useSeoAdmin } from '../use.seo.admin';
import { SeoRoutesTab } from './SeoRoutesTab';
import { SeoSettingsTab } from './SeoSettingsTab';
import { SeoSitemapTab } from './SeoSitemapTab';

const STORE_KEY = 'admin-seo-view';

const Loading: React.FC = () => (
  <div className="space-y-5 px-4 py-4" aria-busy="true">
    <Skeleton className="h-11 w-full rounded-full" />
    {[0, 1, 2, 3].map(i => (
      <div key={i} className="flex gap-3">
        <Skeleton className="size-11 rounded-full" />
        <div className="flex-1 space-y-2 pt-1">
          <Skeleton className="h-4 w-1/3 rounded-full" />
          <Skeleton className="h-3 w-2/3 rounded-full" />
          <Skeleton className="h-5 w-1/4 rounded-full" />
        </div>
      </div>
    ))}
  </div>
);

/** `/admin/seo`: meta data per path, site defaults, sitemap. */
export const SeoArea: React.FC = () => {
  const { t } = useTranslation('seo');
  const admin = useSeoAdmin();
  const data = admin.data;

  let state: React.ReactNode = null;
  if (!data && admin.loading) state = <Loading />;
  else if (!data) {
    state = (
      <div role="alert" className="px-8 py-16 text-center">
        <p className="text-body text-muted-foreground">{t('error.load')}</p>
        <Button className="mt-4 font-bold" onClick={admin.retry}>
          {t('retry')}
        </Button>
      </div>
    );
  }

  const content: Record<string, React.ReactNode> = data
    ? {
        routes: <SeoRoutesTab admin={admin} />,
        settings: (
          <SeoSettingsTab
            key={JSON.stringify(data.settings)}
            admin={admin}
            settings={data.settings}
          />
        ),
        sitemap: (
          <SeoSitemapTab admin={admin} sitemap={data.sitemap} indexing={data.settings.indexing} />
        ),
      }
    : {};

  return (
    <AdminTabsPage
      label={t('tabsLabel')}
      storageKey={STORE_KEY}
      tabs={['routes', 'settings', 'sitemap'].map(item => ({
        value: item,
        label: t(`tabs.${item}`),
        count: item === 'routes' ? data?.routes.length : undefined,
        content: state ?? <div className="pb-10">{content[item]}</div>,
      }))}
    />
  );
};
