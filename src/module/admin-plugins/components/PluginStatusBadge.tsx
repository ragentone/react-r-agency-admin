import { AdminStatusBadge, type AdminTone } from '@ui/admin-kit';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { PluginStatus } from '../types';

/** Color only says the state: active is green, draft is orange, the rest stays neutral. */
const TONE: Record<PluginStatus, AdminTone> = {
  active: 'success',
  installed: 'info',
  inactive: 'default',
  draft: 'warning',
};

/** Status of a plugin as a small pill with its label. */
export const PluginStatusBadge: React.FC<{ status: PluginStatus }> = ({ status }) => {
  const { t } = useTranslation('admin-plugins');
  return <AdminStatusBadge tone={TONE[status]} label={t(`plugins.status.${status}`)} />;
};
