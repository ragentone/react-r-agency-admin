import type { IAdminUser } from '@module/admin-user/types';
import { AdminButton, AdminConfirm } from '@ui/admin-kit';
import { Trash2 } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { useAdminAdminDelete } from '../hooks';

export interface IAdminUserDeletePanelProps {
  user: IAdminUser;
  onDeleted: (user: IAdminUser) => void;
}

/** Delete an admin account (confirmation first). The admin is signed out everywhere at once. */
export const AdminUserDeletePanel: React.FC<IAdminUserDeletePanelProps> = ({ user, onDeleted }) => {
  const { t } = useTranslation('admin-user');
  const { remove } = useAdminAdminDelete();
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const confirm = async () => {
    const failed = await remove(user.id);
    if (failed) {
      setError(failed);
      return;
    }
    toast.success(t('admins.delete.toast', { alias: user.alias }));
    onDeleted(user);
  };

  return (
    <section className="flex flex-col gap-3">
      <p className="text-caption text-muted-foreground">{t('admins.delete.hint')}</p>
      <AdminButton
        variant="destructive"
        fullWidth
        icon={<Trash2 className="size-4" aria-hidden="true" />}
        onClick={() => {
          setError(null);
          setOpen(true);
        }}
      >
        {t('admins.delete.action')}
      </AdminButton>
      {error && (
        <p className="text-caption text-destructive" role="alert">
          {t(error)}
        </p>
      )}
      <AdminConfirm
        open={open}
        onOpenChange={setOpen}
        title={t('admins.delete.title')}
        description={t('admins.delete.description', { alias: user.alias })}
        confirmLabel={t('admins.delete.confirm')}
        destructive
        onConfirm={confirm}
      />
    </section>
  );
};
