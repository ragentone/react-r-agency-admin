import { CoreVariables } from '@core/core.variables.ts';
import { RoutePage } from '@router/components';
import { useParams, useRouter } from '@tanstack/react-router';
import { ADMIN_SCROLL } from '@ui/admin-kit';
import React, { useCallback } from 'react';

import { ProfileView } from '../components/ProfileView.tsx';

/**
 * `/profile/$userId` as a regular page inside the layout (menu stays visible) – no
 * fullscreen overlay. Back arrow: back in the history (opened inside the app) or to the start page.
 */
export const PageProfile: React.FC = () => {
  const router = useRouter();
  const { userId } = useParams({ strict: false }) as { userId?: string };

  const back = useCallback(() => {
    if (router.history.canGoBack()) {
      router.history.back();
      return;
    }
    void router.navigate({ to: CoreVariables.routePathHome, replace: true });
  }, [router]);

  return (
    <RoutePage width="100%" scrollable={false} classes={{ scroll: ADMIN_SCROLL }}>
      {() =>
        userId ? <ProfileView key={userId} userId={userId} onBack={back} embedded={true} /> : null
      }
    </RoutePage>
  );
};
