import {
  AdminDataTable,
  AdminPager,
  AdminSearchInput,
  AdminSelect,
  AdminStatusBadge,
  type IAdminColumn,
  useAdminList,
} from '@ui/admin-kit';
import React, { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { type IKitRow, KIT_ROWS } from './kit.demo.data';
import { KIT_TONE } from './kit.tone';
import { KitRowDrawer } from './KitRowDrawer';

type Mode = 'data' | 'loading' | 'error' | 'empty';

/** Table with search, pager and detail drawer; a switch shows loading, error and empty. */
export const KitListDemo: React.FC = () => {
  const { t } = useTranslation('admin-kit');
  const [mode, setMode] = useState<Mode>('data');
  const list = useAdminList(10);
  const { page, size, search } = list.query;

  const found = useMemo(
    () =>
      KIT_ROWS.filter(row =>
        `${row.name} ${row.email}`.toLowerCase().includes(search.toLowerCase())
      ),
    [search]
  );
  const rows =
    mode === 'data' ? found.slice((page - 1) * size, page * size) : mode === 'empty' ? [] : null;
  const open = KIT_ROWS.find(row => row.id === list.drawerProps.id) ?? null;

  const columns: IAdminColumn<IKitRow>[] = [
    {
      id: 'name',
      header: t('list.name'),
      role: 'title',
      cell: row => <span className="block truncate font-bold">{row.name}</span>,
    },
    {
      id: 'email',
      header: t('list.email'),
      role: 'subtitle',
      cell: row => row.email,
      hideBelow: 'lg',
    },
    {
      id: 'status',
      header: t('list.status'),
      role: 'meta',
      cell: row => (
        <AdminStatusBadge tone={KIT_TONE[row.status]} label={t(`status.${row.status}`)} />
      ),
    },
    {
      id: 'requests',
      header: t('list.requests'),
      role: 'end',
      align: 'right',
      cell: row => row.requests,
    },
  ];

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <AdminSearchInput {...list.searchProps} placeholder={t('list.search')} />
        <div className="sm:w-56">
          <AdminSelect
            value={mode}
            onChange={value => setMode(value as Mode)}
            options={(['data', 'loading', 'error', 'empty'] as const).map(value => ({
              value,
              label: t(`list.mode.${value}`),
            }))}
          />
        </div>
      </div>
      <AdminDataTable
        rows={rows}
        columns={columns}
        rowKey={row => row.id}
        rowLabel={row => row.name}
        onOpen={row => list.open(row.id)}
        error={mode === 'error' ? t('list.error') : null}
        onRetry={() => setMode('data')}
        empty={{ title: t('list.emptyTitle'), text: t('list.emptyText') }}
      />
      {mode === 'data' && <AdminPager {...list.pagerProps(found.length)} />}
      <KitRowDrawer
        key={list.drawerKey}
        row={open}
        open={list.drawerProps.open}
        onOpenChange={list.drawerProps.onOpenChange}
      />
    </div>
  );
};
