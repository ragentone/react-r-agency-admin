import { useLoadMoreSentinel } from '@core/notify/hooks/use.load.more.sentinel.ts';
import type { AdminRoleUpdate, IAdminRoleResult, IAdminUser } from '@module/admin-user/types';
import { AdminButton, AdminDataTable } from '@ui/admin-kit';
import { Loader2, RefreshCw, ShieldCheck } from 'lucide-react';
import React, { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useAdminAdmins } from '../hooks';
import { useAdminUserColumns } from './admin-user.columns';
import { AdminUserCreateButton } from './AdminUserCreateButton';
import { AdminUserDrawer } from './AdminUserDrawer';

export interface IAdminAdminsViewProps {
  saving: boolean;
  onUpdate: (user: IAdminUser, change: AdminRoleUpdate) => Promise<IAdminRoleResult>;
}

/** Super administrator: every admin account, infinite scroll → tap → role drawer. */
export const AdminAdminsView: React.FC<IAdminAdminsViewProps> = ({ saving, onUpdate }) => {
  const { t } = useTranslation('admin-user');
  const { users, total, loading, loaded, error, hasMore, reload, loadMore, replace, remove } =
    useAdminAdmins();
  const columns = useAdminUserColumns();
  const [openedId, setOpenedId] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  // Snapshot keeps the drawer content while it closes.
  const [snapshot, setSnapshot] = useState<IAdminUser | null>(null);
  const opened = useMemo(
    () => users.find(user => user.id === openedId) ?? snapshot,
    [users, openedId, snapshot]
  );
  const sentinel = useLoadMoreSentinel(loaded && hasMore && !loading, loadMore);
  const failed = Boolean(error) && users.length === 0;

  useEffect(() => {
    void reload();
  }, [reload]);

  const open = (user: IAdminUser) => {
    setOpenedId(user.id);
    setSnapshot(user);
    setDrawerOpen(true);
  };
  const changed = (user: IAdminUser) => {
    replace(user);
    setSnapshot(user);
  };
  const deleted = (user: IAdminUser) => {
    setDrawerOpen(false);
    remove(user.id);
  };

  return (
    <>
      <div className="flex items-center justify-between gap-3 pb-3">
        <p className="flex min-w-0 items-center gap-2 text-caption text-muted-foreground tabular-nums">
          <ShieldCheck className="size-4 shrink-0" aria-hidden />
          <span aria-live="polite">{loaded ? t('admins.count', { count: total }) : '…'}</span>
        </p>
        <div className="flex shrink-0 items-center gap-2">
          <AdminButton
            onClick={() => void reload()}
            disabled={loading}
            aria-label={t('admins.reload')}
            title={t('admins.reload')}
            variant="outline"
            size="icon-lg"
            icon={<RefreshCw className={loading ? 'animate-spin' : undefined} aria-hidden />}
          />
          <AdminUserCreateButton onCreated={() => void reload()} />
        </div>
      </div>
      <AdminDataTable
        rows={failed || !loaded ? null : users}
        columns={columns}
        rowKey={user => user.id}
        rowLabel={user => user.alias}
        onOpen={open}
        error={failed ? t('error.load') : null}
        onRetry={() => void reload()}
        empty={{ title: t('admins.empty') }}
      />
      <div ref={sentinel} className="flex h-12 items-center justify-center" aria-hidden={!loading}>
        {loading && <Loader2 className="size-4 animate-spin text-muted-foreground" aria-hidden />}
      </div>
      {error && users.length > 0 && (
        <AdminButton
          variant="outline"
          className="mx-auto mb-4 flex"
          onClick={() => void loadMore()}
        >
          {t('retry')}
        </AdminButton>
      )}
      <AdminUserDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        user={opened}
        saving={saving}
        onUpdate={onUpdate}
        onChanged={changed}
        onDeleted={deleted}
      />
    </>
  );
};
