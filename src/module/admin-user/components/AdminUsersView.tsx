import { ADMIN_SEARCH_DEBOUNCE, ADMIN_SEARCH_MIN } from '@module/admin/const';
import type { AdminRoleUpdate, IAdminRoleResult, IAdminUser } from '@module/admin-user/types';
import { AdminButton, AdminDataTable, AdminPanel, AdminSearchInput } from '@ui/admin-kit';
import { useDebounce } from '@uidotdev/usehooks';
import { UserSearch } from 'lucide-react';
import React, { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useAdminUsers } from '../hooks';
import { useAdminUserColumns } from './admin-user.columns';
import { AdminUserDrawer } from './AdminUserDrawer';

export interface IAdminUsersViewProps {
  saving: boolean;
  onUpdate: (user: IAdminUser, change: AdminRoleUpdate) => Promise<IAdminRoleResult>;
}

/** Search users (alias / e-mail / id) → tap → role drawer. Nothing is loaded before a search. */
export const AdminUsersView: React.FC<IAdminUsersViewProps> = ({ saving, onUpdate }) => {
  const { t } = useTranslation('admin-user');
  const { users, total, loading, loaded, error, hasMore, search, loadMore, replace, removeUser } =
    useAdminUsers();
  const columns = useAdminUserColumns();
  const [query, setQuery] = useState('');
  const debounced = useDebounce(query, ADMIN_SEARCH_DEBOUNCE);
  const [openedId, setOpenedId] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  // Snapshot keeps the drawer content while it closes.
  const [snapshot, setSnapshot] = useState<IAdminUser | null>(null);
  const opened = useMemo(
    () => users.find(user => user.id === openedId) ?? snapshot,
    [users, openedId, snapshot]
  );

  useEffect(() => {
    void search(debounced);
  }, [debounced, search]);

  const open = (user: IAdminUser) => {
    setOpenedId(user.id);
    setSnapshot(user);
    setDrawerOpen(true);
  };
  const forceDeleted = (user: IAdminUser) => {
    removeUser(user.id);
    setDrawerOpen(false);
  };
  const changed = (user: IAdminUser) => {
    replace(user);
    setSnapshot(user);
  };

  const searching = debounced.trim().length >= ADMIN_SEARCH_MIN;
  const failed = Boolean(error) && users.length === 0;

  return (
    <>
      <div className="flex items-center gap-2 pb-3">
        <AdminSearchInput
          value={query}
          onChange={setQuery}
          placeholder={t('users.searchPlaceholder')}
        />
      </div>
      {!searching ? (
        <AdminPanel>
          <div className="mx-auto flex max-w-sm flex-col items-center px-8 py-16 text-center">
            <span className="grid size-12 place-items-center rounded-xl bg-muted">
              <UserSearch className="size-5" aria-hidden />
            </span>
            <h2 className="mt-4 text-title font-bold">{t('users.idleTitle')}</h2>
            <p className="mt-1 text-body text-muted-foreground">
              {t('users.idle', { count: ADMIN_SEARCH_MIN })}
            </p>
          </div>
        </AdminPanel>
      ) : (
        <>
          {loaded && (
            <p
              className="px-1 pb-2 text-caption text-muted-foreground tabular-nums"
              aria-live="polite"
            >
              {t('users.found', { count: total })}
            </p>
          )}
          <AdminDataTable
            rows={failed || (loading && !loaded) ? null : users}
            columns={columns}
            rowKey={user => user.id}
            rowLabel={user => user.alias}
            onOpen={open}
            error={failed ? t('error.load') : null}
            onRetry={() => void search(debounced)}
            empty={{ title: t('users.noResults', { term: debounced.trim() }) }}
          />
          {hasMore && (
            <AdminButton
              variant="outline"
              fullWidth
              className="mt-3"
              loading={loading}
              disabled={loading}
              onClick={() => void loadMore()}
            >
              {t('users.more', { count: total - users.length })}
            </AdminButton>
          )}
        </>
      )}
      <AdminUserDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        user={opened}
        saving={saving}
        onUpdate={onUpdate}
        onChanged={changed}
        onForceDeleted={forceDeleted}
      />
    </>
  );
};
