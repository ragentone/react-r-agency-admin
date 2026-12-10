import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { AdminNoAccess } from '@module/admin/components/AdminNoAccess';
import { RoutePage } from '@router/components';
import { useNavigate, useParams } from '@tanstack/react-router';
import { ADMIN_SCROLL, AdminLoadState, AdminPage } from '@ui/admin-kit';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { AdminBrandApi, type IAdminBrand } from '../api';
import { InstanceEditor } from '../components/InstanceEditor';
import { ADMIN_FRONTEND_ROLES, ADMIN_FRONTEND_ROUTE } from '../const';

/** `/admin/frontend/:instanceKey`: brand of one instance (logo, title, subtitle). */
export const PageAdminFrontendDetail: React.FC = () => {
  const { t } = useTranslation('admin-frontend');
  const navigate = useNavigate();
  const { instanceKey } = useParams({ strict: false }) as { instanceKey?: string };
  const key = (instanceKey ?? '').toLowerCase();
  const [instance, setInstance] = useState<IAdminBrand | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [tick, setTick] = useState(0);

  useEffect(() => {
    let active = true;
    void AdminBrandApi.get(key).then(result => {
      if (!active) return;
      if (result.ok) setInstance(result.brand);
      else setError(t(`errors.${result.error}`, { defaultValue: t('errors.unknown') }));
    });
    return () => {
      active = false;
    };
  }, [key, t, tick]);

  const retry = () => {
    setError(null);
    setTick(value => value + 1);
  };

  const back = () => void navigate({ to: ADMIN_FRONTEND_ROUTE });

  return (
    <RoutePage width="100%" scrollable={false} classes={{ scroll: ADMIN_SCROLL }}>
      <RoleGate roles={ADMIN_FRONTEND_ROLES} fallback={<AdminNoAccess />}>
        <AdminPage
          title={instance?.name ?? ''}
          description={key}
          width="base"
          onBack={back}
          backLabel={t('instance.back')}
        >
          {instance ? (
            <InstanceEditor key={instance.key} instance={instance} onRemoved={back} />
          ) : (
            <AdminLoadState error={error} onRetry={retry} />
          )}
        </AdminPage>
      </RoleGate>
    </RoutePage>
  );
};
