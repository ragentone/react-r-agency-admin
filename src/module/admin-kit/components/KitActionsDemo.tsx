import {
  AdminBulkBar,
  AdminButton,
  AdminCheckBox,
  AdminChoice,
  AdminFilterDrawer,
  AdminListRow,
  AdminPanel,
  AdminRowMenu,
  type IAdminRowMenuItem,
} from '@ui/admin-kit';
import { Copy, Download, Pencil, Trash2 } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

const ROWS = ['Anna Weber', 'Ben Fischer', 'Clara Meyer'];

/** Row menu with a confirmed delete, bulk selection bar and filter drawer. */
export const KitActionsDemo: React.FC = () => {
  const { t } = useTranslation('admin-kit');
  const [selected, setSelected] = useState<string[]>([]);
  const [filterOpen, setFilterOpen] = useState(false);
  const [draft, setDraft] = useState('all');
  const [applied, setApplied] = useState('all');

  const menuFor = (name: string): IAdminRowMenuItem[] => [
    {
      key: 'edit',
      label: t('actions.edit'),
      icon: Pencil,
      onSelect: () => {
        toast.success(t('actions.done'));
      },
    },
    {
      key: 'copy',
      label: t('actions.duplicate'),
      icon: Copy,
      onSelect: () => {
        toast.success(t('actions.done'));
      },
    },
    {
      key: 'delete',
      label: t('actions.delete'),
      icon: Trash2,
      destructive: true,
      confirm: { title: t('actions.deleteTitle', { name }), description: t('actions.deleteText') },
      onSelect: () => {
        toast.success(t('actions.done'));
      },
    },
  ];

  const toggle = (name: string) =>
    setSelected(list =>
      list.includes(name) ? list.filter(item => item !== name) : [...list, name]
    );

  return (
    <div className="flex flex-col gap-4 md:gap-6">
      <AdminPanel title={t('actions.rows')} flush>
        {ROWS.map(name => (
          <AdminListRow
            key={name}
            title={name}
            meta={t('actions.rowMeta')}
            end={
              <AdminCheckBox
                checked={selected.includes(name)}
                onChange={() => toggle(name)}
                label={t('actions.select')}
                className="min-h-0"
              />
            }
            menu={<AdminRowMenu items={menuFor(name)} label={t('actions.rowMenu', { name })} />}
          />
        ))}
      </AdminPanel>

      <AdminBulkBar count={selected.length} onClear={() => setSelected([])}>
        <AdminButton variant="outline" size="sm">
          <Download aria-hidden />
          {t('actions.export')}
        </AdminButton>
      </AdminBulkBar>

      <AdminPanel
        title={t('actions.filter')}
        description={t('actions.filterText', { value: t(`actions.status.${applied}`) })}
      >
        <AdminButton variant="outline" onClick={() => setFilterOpen(true)}>
          {t('actions.openFilter')}
        </AdminButton>
      </AdminPanel>

      <AdminFilterDrawer
        open={filterOpen}
        onOpenChange={setFilterOpen}
        title={t('actions.filter')}
        description={t('actions.filterDesc')}
        dirty={draft !== applied}
        onApply={() => setApplied(draft)}
        onReset={() => {
          setDraft('all');
          setApplied('all');
        }}
      >
        <AdminChoice
          label={t('actions.statusLabel')}
          value={draft}
          onChange={setDraft}
          options={[
            { value: 'all', label: t('actions.status.all') },
            { value: 'active', label: t('actions.status.active') },
            { value: 'blocked', label: t('actions.status.blocked') },
          ]}
        />
      </AdminFilterDrawer>
    </div>
  );
};
