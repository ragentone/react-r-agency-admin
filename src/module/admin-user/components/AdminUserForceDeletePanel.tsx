import type { IAdminUser } from '@module/admin-user/types';
import { AdminButton, AdminConfirm } from '@ui/admin-kit';
import { Trash2 } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { useAdminUserForceDelete } from '../hooks';

export interface IAdminUserForceDeletePanelProps {
  user: IAdminUser;
  onDeleted: (user: IAdminUser) => void;
}

/** Force delete any user (confirmation first). The user is signed out everywhere and its data is removed. */
export const AdminUserForceDeletePanel: React.FC<IAdminUserForceDeletePanelProps> = ({
  user,
  onDeleted,
}) => {
  const { t } = useTranslation('admin-user');
  const { remove } = useAdminUserForceDelete();
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const confirm = async () => {
    const failed = await remove(user.id);
    if (failed) {
      setError(failed);
      return;
    }
    toast.success(t('users.forceDelete.toast', { alias: user.alias }));
    onDeleted(user);
  };

  return (
    <section className="flex flex-col gap-3">
      <p className="text-caption text-muted-foreground">{t('users.forceDelete.hint')}</p>
      <AdminButton
        variant="destructive"
        fullWidth
        icon={<Trash2 className="size-4" aria-hidden="true" />}
        onClick={() => {
          setError(null);
          setOpen(true);
        }}
      >
        {t('users.forceDelete.action')}
      </AdminButton>
      {error && (
        <p className="text-caption text-destructive" role="alert">
          {t(error)}
        </p>
      )}
      <AdminConfirm
        open={open}
        onOpenChange={setOpen}
        title={t('users.forceDelete.title', { alias: user.alias })}
        description={t('users.forceDelete.description')}
        confirmLabel={t('users.forceDelete.confirm')}
        destructive
        onConfirm={confirm}
      />
    </section>
  );
};
