import { HeaderIconButton } from '@core/layout/components/HeaderIconButton.tsx';
import { Bell } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { useAuth } from '../../auth/components/use.auth.ts';
import { useNotifyBadge, useNotifyStore } from '../store';

/** Bell with the unread counter in the page header. Signed-in users only. */
export const NotifyBellButton: React.FC = () => {
  const { authorized, userMeta } = useAuth();
  const { t } = useTranslation('notify');
  const badge = useNotifyBadge();
  const drawerOpen = useNotifyStore(state => state.drawerOpen);
  if (!authorized || !userMeta?.id) return null;

  return (
    <HeaderIconButton
      label={t('title')}
      icon={Bell}
      badge={badge > 0 ? badge : undefined}
      active={drawerOpen}
      onClick={() => useNotifyStore.getState().openDrawer()}
    />
  );
};
