import {
  AdminAccordion,
  AdminButton,
  AdminCollapsible,
  AdminListRow,
  AdminNotice,
  AdminPanel,
  AdminSection,
  AdminSkeleton,
  AdminTree,
  type IAdminTreeNode,
} from '@ui/admin-kit';
import { FileText, Folder } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

const TREE: IAdminTreeNode[] = [
  {
    id: 'catalog',
    label: 'Katalog',
    icon: <Folder className="size-4" aria-hidden />,
    meta: '12',
    children: [
      {
        id: 'items',
        label: 'Artikel',
        icon: <FileText className="size-4" aria-hidden />,
        meta: '84',
      },
      {
        id: 'orders',
        label: 'Bestellungen',
        icon: <FileText className="size-4" aria-hidden />,
        meta: '9',
      },
    ],
  },
  { id: 'seo', label: 'SEO', meta: '3' },
];

/** Page building blocks: sections, notices, tree, list rows and skeletons. */
export const KitPageDemo: React.FC = () => {
  const { t } = useTranslation('admin-kit');
  const [selected, setSelected] = useState<string | null>('items');
  const [loading, setLoading] = useState(false);

  return (
    <div className="flex flex-col gap-6">
      <AdminSection
        title={t('page.section')}
        description={t('page.sectionText')}
        action={
          <AdminButton variant="outline" size="sm">
            {t('page.action')}
          </AdminButton>
        }
      >
        <AdminTree
          nodes={TREE}
          selectedId={selected}
          onSelect={node => setSelected(node.id)}
          label={t('page.tree')}
        />
      </AdminSection>

      <AdminPanel title={t('page.notices')}>
        <div className="flex flex-col gap-3">
          <AdminNotice
            tone="info"
            title={t('page.noticeInfo')}
            description={t('page.noticeInfoText')}
          />
          <AdminNotice tone="success" title={t('page.noticeSuccess')} />
          <AdminNotice
            tone="warning"
            title={t('page.noticeWarning')}
            description={t('page.noticeWarningText')}
          />
          <AdminNotice
            tone="error"
            title={t('page.noticeError')}
            description={t('page.noticeErrorText')}
            action={
              <AdminButton variant="outline" size="sm">
                {t('page.retry')}
              </AdminButton>
            }
          />
        </div>
      </AdminPanel>

      <AdminPanel title={t('page.rows')} flush>
        {['Anna Weber', 'Ben Fischer', 'Clara Meyer'].map(name => (
          <AdminListRow
            key={name}
            title={name}
            meta={t('page.rowMeta')}
            end={<span className="text-caption text-muted-foreground">{t('page.open')}</span>}
            onOpen={() => setSelected(name)}
          />
        ))}
      </AdminPanel>

      <AdminPanel title={t('page.skeleton')}>
        <div className="flex flex-col gap-4">
          <AdminButton variant="outline" size="sm" onClick={() => setLoading(value => !value)}>
            {t('page.toggleLoading')}
          </AdminButton>
          {loading ? (
            <>
              <AdminSkeleton variant="list" rows={3} />
              <AdminSkeleton variant="card" />
              <AdminSkeleton variant="form" rows={2} />
            </>
          ) : (
            <p className="text-caption text-muted-foreground">{t('page.loaded')}</p>
          )}
        </div>
      </AdminPanel>

      <AdminPanel title={t('page.accordion')}>
        <AdminAccordion
          items={[
            { value: 'q1', title: t('page.q1'), content: t('page.a1') },
            { value: 'q2', title: t('page.q2'), content: t('page.a2') },
          ]}
        />
      </AdminPanel>

      <AdminCollapsible title={t('page.collapsible')} description={t('page.collapsibleText')}>
        <p>{t('page.collapsibleBody')}</p>
      </AdminCollapsible>
    </div>
  );
};
