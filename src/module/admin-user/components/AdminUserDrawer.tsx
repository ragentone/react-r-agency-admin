import { useRoles } from '@core/auth/roles/use.roles.ts';
import { AdminBanPanel } from '@core/security/components/AdminBanPanel.tsx';
import type { AdminRoleUpdate, IAdminRoleResult, IAdminUser } from '@module/admin-user/types';
import { AdminDetailDrawer } from '@ui/admin-kit';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { AdminRoleEditor } from './AdminRoleEditor';
import { AdminUserAgePanel } from './AdminUserAgePanel';
import { AdminUserDeletePanel } from './AdminUserDeletePanel';
import { AdminUserForceDeletePanel } from './AdminUserForceDeletePanel';
import { AdminUserHeader } from './AdminUserHeader';
import { AdminUserTestPushPanel } from './AdminUserTestPushPanel';

export interface IAdminUserDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  user: IAdminUser | null;
  saving: boolean;
  onUpdate: (user: IAdminUser, change: AdminRoleUpdate) => Promise<IAdminRoleResult>;
  onChanged: (user: IAdminUser) => void;
  /** Admin list only: shows "delete admin" (super administrator, not for super admins / yourself). */
  onDeleted?: (user: IAdminUser) => void;
  /** User management only: shows "force delete" (`super:admin:user`, not for super users / yourself). */
  onForceDeleted?: (user: IAdminUser) => void;
}

/** Right drawer: one user – roles, test push, ban and deletion. Closing is blocked while saving. */
export const AdminUserDrawer: React.FC<IAdminUserDrawerProps> = ({
  open,
  onOpenChange,
  user,
  saving,
  onUpdate,
  onChanged,
  onDeleted,
  onForceDeleted,
}) => {
  const { t } = useTranslation('admin-user');
  const { can } = useRoles();
  const deletable = can('super:admin:user') && Boolean(user) && !user?.superUser && !user?.self;
  const canDelete = Boolean(onDeleted) && deletable;
  const canForceDelete = Boolean(onForceDeleted) && deletable;
  const close = (next: boolean) => {
    if (!saving) onOpenChange(next);
  };

  return (
    <AdminDetailDrawer
      narrow
      open={open}
      onOpenChange={close}
      title={t('drawer.title')}
      description={t('drawer.description')}
      loaded={user !== null}
      busy={saving}
    >
      {user && (
        <div className="flex flex-col gap-6">
          <AdminUserHeader user={user} />
          <AdminUserAgePanel key={`age-${user.id}`} userId={user.id} />
          <AdminRoleEditor user={user} saving={saving} onUpdate={onUpdate} onChanged={onChanged} />
          <AdminUserTestPushPanel key={`push-${user.id}`} user={user} />
          {canDelete && onDeleted && <AdminUserDeletePanel user={user} onDeleted={onDeleted} />}
          {canForceDelete && onForceDeleted && (
            <AdminUserForceDeletePanel user={user} onDeleted={onForceDeleted} />
          )}
          {!user.superUser && <AdminBanPanel key={user.id} userId={user.id} disabled={saving} />}
        </div>
      )}
    </AdminDetailDrawer>
  );
};
