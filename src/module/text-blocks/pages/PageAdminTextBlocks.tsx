import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { AdminNoAccess } from '@module/admin/components/AdminNoAccess';
import { RoutePage } from '@router/components';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { ADMIN_SCROLL, ADMIN_WIDTH } from '../../admin/ui/AdminPage';
import { TextBlockArea } from '../components/TextBlockArea';
import { TEXT_BLOCKS_ADMIN_ROLES } from '../const';

/** `/admin/text-blocks`: texts used across the apps, per language. */
export const PageAdminTextBlocks: React.FC = () => {
  const { t } = useTranslation('text-blocks');
  return (
    <RoutePage
      width={ADMIN_WIDTH.base}
      scrollable={true}
      classes={{ scroll: ADMIN_SCROLL }}
      header={{
        fullWidth: true,
        className: 'bg-background',
        title: t('title'),
        description: t('subtitle'),
      }}
    >
      <RoleGate roles={TEXT_BLOCKS_ADMIN_ROLES} fallback={<AdminNoAccess />}>
        <TextBlockArea />
      </RoleGate>
    </RoutePage>
  );
};
