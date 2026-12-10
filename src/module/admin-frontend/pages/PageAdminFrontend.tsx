import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { AdminNoAccess } from '@module/admin/components/AdminNoAccess';
import { RoutePage } from '@router/components';
import { useNavigate } from '@tanstack/react-router';
import { ADMIN_SCROLL, AdminButton, AdminPage } from '@ui/admin-kit';
import { Plus } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { AdminBrandApi, type IAdminBrand } from '../api';
import { InstanceCreateDialog } from '../components/InstanceCreateDialog';
import { InstanceTable } from '../components/InstanceTable';
import { ADMIN_FRONTEND_ROLES, adminFrontendPath } from '../const';

/** `/admin/frontend`: the frontend instances (one per domain). A tap opens the details. */
export const PageAdminFrontend: React.FC = () => {
  const { t } = useTranslation('admin-frontend');
  const navigate = useNavigate();
  const [instances, setInstances] = useState<IAdminBrand[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);

  const [tick, setTick] = useState(0);

  useEffect(() => {
    let active = true;
    void AdminBrandApi.list().then(result => {
      if (!active) return;
      if (result.ok) setInstances(result.instances);
      else setError(t(`errors.${result.error}`, { defaultValue: t('errors.unknown') }));
    });
    return () => {
      active = false;
    };
  }, [t, tick]);

  const retry = () => {
    setError(null);
    setTick(value => value + 1);
  };

  const open = (key: string) => void navigate({ to: adminFrontendPath(key) });

  return (
    <RoutePage width="100%" scrollable={false} classes={{ scroll: ADMIN_SCROLL }}>
      <RoleGate roles={ADMIN_FRONTEND_ROLES} fallback={<AdminNoAccess />}>
        <AdminPage
          title={t('title')}
          description={t('instance.hint')}
          width="base"
          actions={
            <AdminButton
              variant="outline"
              size="icon-md"
              aria-label={t('instance.createTitle')}
              title={t('instance.createTitle')}
              onClick={() => setCreating(true)}
            >
              <Plus className="size-4" />
            </AdminButton>
          }
        >
          <InstanceTable instances={instances} error={error} onRetry={retry} onOpen={open} />
          <InstanceCreateDialog
            open={creating}
            onOpenChange={setCreating}
            onCreated={created => open(created.key)}
          />
        </AdminPage>
      </RoleGate>
    </RoutePage>
  );
};
