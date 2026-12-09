import { ADMIN_PLUGINS_ROUTE } from '@module/admin/const';
import { RoutePage } from '@router/components';
import { useNavigate } from '@tanstack/react-router';
import { ADMIN_SCROLL, AdminPage } from '@ui/admin-kit';
import React from 'react';
import { useTranslation } from 'react-i18next';

interface IPluginDetailFrameProps {
  name?: string;
  pluginId?: string;
  /** Actions at the right edge of the page header, e.g. the plugin action menu. */
  actions?: React.ReactNode;
  children?: React.ReactNode;
}

/** Page of one plugin: header with back button, name, id and actions. */
export const PluginDetailFrame: React.FC<IPluginDetailFrameProps> = ({
  name,
  pluginId,
  actions,
  children,
}) => {
  const { t } = useTranslation('admin-plugins');
  const navigate = useNavigate();

  return (
    <RoutePage width="100%" scrollable={false} classes={{ scroll: ADMIN_SCROLL }}>
      <AdminPage
        title={name ?? ''}
        description={pluginId}
        width="base"
        slot="admin-plugin"
        onBack={() => void navigate({ to: ADMIN_PLUGINS_ROUTE })}
        backLabel={t('plugins.details.back')}
        actions={actions}
      >
        {children}
      </AdminPage>
    </RoutePage>
  );
};
