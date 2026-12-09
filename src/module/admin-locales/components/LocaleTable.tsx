import { AdminDataTable, AdminStatusBadge, type IAdminColumn } from '@ui/admin-kit';
import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

import type { ILocaleItem } from '../types';

/** All languages: name, code, time zone, base marker and status. A row opens its config drawer. */
export const LocaleTable: React.FC<{
  locales: ILocaleItem[];
  loading: boolean;
  failed: boolean;
  onRetry: () => void;
  onOpen: (code: string) => void;
}> = ({ locales, loading, failed, onRetry, onOpen }) => {
  const { t } = useTranslation('admin-locales');

  const columns = useMemo<IAdminColumn<ILocaleItem>[]>(
    () => [
      { id: 'language', header: t('column.language'), role: 'title', cell: locale => locale.name },
      {
        id: 'code',
        header: t('column.code'),
        role: 'subtitle',
        cell: locale => <span className="font-mono">{locale.code}</span>,
      },
      { id: 'zone', header: t('column.zone'), role: 'meta', cell: locale => locale.timezone },
      {
        id: 'base',
        header: t('column.base'),
        hideBelow: 'xl',
        cell: locale => (locale.isBase ? <AdminStatusBadge tone="info" label={t('base')} /> : '—'),
      },
      {
        id: 'status',
        header: t('column.status'),
        role: 'end',
        cell: locale => (
          <AdminStatusBadge
            tone={locale.active ? 'success' : 'default'}
            label={t(locale.active ? 'active' : 'inactive')}
          />
        ),
      },
    ],
    [t]
  );

  return (
    <AdminDataTable
      rows={loading || failed ? null : locales}
      columns={columns}
      rowKey={locale => locale.code}
      rowLabel={locale => locale.name}
      onOpen={locale => onOpen(locale.code)}
      error={failed ? t('error.load') : null}
      onRetry={onRetry}
      empty={{ title: t('noLanguages') }}
    />
  );
};
