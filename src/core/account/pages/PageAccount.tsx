import { AccountView } from '@core/account/components';
import { CoreVariables } from '@core/core.variables.ts';
import { CorePage } from '@core/page/CorePage.tsx';
import { useRouter } from '@tanstack/react-router';
import React, { useCallback } from 'react';
import { useTranslation } from 'react-i18next';

/**
 * `/account` as a regular page inside the layout (menu stays visible) – no fullscreen
 * overlay. Back arrow: back in the history (opened inside the app) or to the start page.
 */
export const PageAccount: React.FC = () => {
  const { t } = useTranslation('account');
  const router = useRouter();

  const back = useCallback(() => {
    if (router.history.canGoBack()) {
      router.history.back();
      return;
    }
    void router.navigate({ to: CoreVariables.routePathHome, replace: true });
  }, [router]);

  return (
    // Same 720px column as the profile; the view brings its own padding.
    <CorePage flush={true} width={720} title={t('title')} description={t('subtitle')} onBack={back}>
      <AccountView embedded={true} />
    </CorePage>
  );
};
