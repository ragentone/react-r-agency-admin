import { AdminButton, AdminToolbar } from '@ui/admin-kit';
import { Plus } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

export type PageFilter = 'all' | 'published' | 'draft';
const FILTERS: PageFilter[] = ['all', 'published', 'draft'];

interface IAdminPagesToolbarProps {
  query: string;
  onQuery: (value: string) => void;
  filter: PageFilter;
  onFilter: (value: PageFilter) => void;
  counts: Record<PageFilter, number>;
  /** Filter tabs only make sense once there are pages. */
  showFilter: boolean;
  onCreate: () => void;
}

/** Search, "new page" and the published / draft filter above the pages list. */
export const AdminPagesToolbar: React.FC<IAdminPagesToolbarProps> = ({
  query,
  onQuery,
  filter,
  onFilter,
  counts,
  showFilter,
  onCreate,
}) => {
  const { t } = useTranslation('admin-site');
  return (
    <AdminToolbar
      inPanel={true}
      query={query}
      onQuery={onQuery}
      searchPlaceholder={t('pages.searchPlaceholder')}
      filter={
        showFilter
          ? {
              label: t('pages.filterLabel'),
              value: filter,
              onChange: value => onFilter(value as PageFilter),
              tabs: FILTERS.map(value => ({
                value,
                label: t(`pages.filter.${value}`),
                count: counts[value],
              })),
            }
          : undefined
      }
      actions={
        <AdminButton size="md" onClick={onCreate} aria-label={t('pages.create')} icon={<Plus />}>
          <span className="hidden min-[400px]:inline">{t('pages.new')}</span>
        </AdminButton>
      }
    />
  );
};
