import { AdminButton, AdminEmpty, AdminLoadState } from '@ui/admin-kit';
import { FilePlus2, FileText, Plus } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { ISitePage } from '../types';
import { AdminPageItem } from './AdminPageItem';
import { AdminPagesTable } from './AdminPagesTable';

interface IAdminPagesBodyProps {
  all: number;
  visible: ISitePage[];
  loading: boolean;
  loaded: boolean;
  error: boolean;
  onRetry: () => void;
  onCreate: () => void;
  onOpen: (page: ISitePage) => void;
}

/** List states: loading, error, empty, no hits, rows (cards on phones, table from `md`). */
export const AdminPagesBody: React.FC<IAdminPagesBodyProps> = ({
  all,
  visible,
  loading,
  loaded,
  error,
  onRetry,
  onCreate,
  onOpen,
}) => {
  const { t } = useTranslation('admin-site');
  if (loading && !loaded) return <AdminLoadState error={null} onRetry={onRetry} />;
  if (error && all === 0) return <AdminLoadState error={t('error.load')} onRetry={onRetry} />;
  if (all === 0) {
    return (
      <AdminEmpty
        icon={<FilePlus2 />}
        title={t('pages.emptyTitle')}
        text={t('pages.empty')}
        action={
          <AdminButton onClick={onCreate} icon={<Plus />}>
            {t('pages.create')}
          </AdminButton>
        }
      />
    );
  }
  if (visible.length === 0) return <AdminEmpty icon={<FileText />} title={t('pages.noResults')} />;
  return (
    <>
      <ul className="divide-y divide-border/50 md:hidden" aria-busy={loading}>
        {visible.map(page => (
          <AdminPageItem key={page.id} page={page} onOpen={onOpen} />
        ))}
      </ul>
      <AdminPagesTable pages={visible} onOpen={onOpen} />
    </>
  );
};
