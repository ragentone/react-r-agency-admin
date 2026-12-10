import type { IAdminUser } from '@module/admin-user/types';
import { type IAdminColumn } from '@ui/admin-kit';
import { Lock } from 'lucide-react';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

import { AdminAvatar } from './AdminAvatar';

/** Columns of every user list: user (avatar, alias), e-mail. Phones show them as cards. */
export const useAdminUserColumns = (): IAdminColumn<IAdminUser>[] => {
  const { t } = useTranslation('admin-user');
  return useMemo(
    () => [
      {
        id: 'user',
        header: t('users.col.user'),
        role: 'title',
        cell: user => (
          <span className="flex min-w-0 items-center gap-3">
            <AdminAvatar user={user} className="size-9" />
            <span className="flex min-w-0 items-center gap-1.5">
              <span className="truncate font-bold">{user.alias}</span>
              {user.locked && (
                <Lock className="size-3.5 shrink-0 text-muted-foreground" aria-hidden />
              )}
            </span>
          </span>
        ),
      },
      {
        id: 'email',
        header: t('users.col.email'),
        role: 'subtitle',
        hideBelow: 'lg',
        cell: user => <span className="text-muted-foreground">{user.email}</span>,
      },
    ],
    [t]
  );
};
