import { AdminButton, AdminSearchInput, AdminTabsBar } from '@ui/admin-kit';
import { Tabs } from '@ui/shad-cn/components/tabs.tsx';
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
  const tabs = FILTERS.map(value => ({
    value,
    label: t(`pages.filter.${value}`),
    count: counts[value],
  }));
  return (
    <div className="space-y-2 border-b border-border/50 p-3">
      <div className="flex items-center gap-2">
        <AdminSearchInput
          value={query}
          onChange={onQuery}
          placeholder={t('pages.searchPlaceholder')}
        />
        <AdminButton size="md" onClick={onCreate} aria-label={t('pages.create')} icon={<Plus />}>
          <span className="hidden min-[400px]:inline">{t('pages.new')}</span>
        </AdminButton>
      </div>
      {showFilter && (
        <Tabs value={filter} onValueChange={value => onFilter(value as PageFilter)}>
          <AdminTabsBar tabs={tabs} label={t('pages.filterLabel')} />
        </Tabs>
      )}
    </div>
  );
};
