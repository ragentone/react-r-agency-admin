import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { useAdminPages } from '../hooks';
import type { ISitePage, ISitePageValues } from '../types';
import { AdminPageFormDrawer } from './AdminPageFormDrawer';
import { AdminPagesBody } from './AdminPagesBody';
import { AdminPagesToolbar, type PageFilter } from './AdminPagesToolbar';

/** Dynamic pages: list (filter + search) → tap → editor drawer; "+" creates a new page. */
export const AdminPagesView: React.FC = () => {
  const { t } = useTranslation('admin-site');
  const { pages, loading, loaded, saving, error, load, fetchOne, create, update, remove } =
    useAdminPages();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<PageFilter>('all');

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mode, setMode] = useState<'create' | 'edit'>('create');
  const [editing, setEditing] = useState<ISitePage | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  // Only the latest "open" may fill the drawer.
  const request = useRef(0);

  useEffect(() => {
    void load();
  }, [load]);

  const visible = useMemo(() => {
    const term = query.trim().toLowerCase();
    return pages.filter(
      page =>
        (filter === 'all' || page.published === (filter === 'published')) &&
        (!term ||
          page.title.toLowerCase().includes(term) ||
          page.slug.includes(term) ||
          page.summary.toLowerCase().includes(term))
    );
  }, [pages, query, filter]);

  const openCreate = () => {
    request.current += 1;
    setMode('create');
    setEditing(null);
    setLoadError(null);
    setDrawerOpen(true);
  };

  const openEdit = async (item: ISitePage) => {
    const id = ++request.current;
    setMode('edit');
    setEditing(null);
    setLoadError(null);
    setDrawerOpen(true);
    const result = await fetchOne(item.id);
    if (id !== request.current) return;
    if (result.ok && result.page) setEditing(result.page);
    else setLoadError(result.error ?? 'error.load');
  };

  const submit = async (values: ISitePageValues): Promise<string | null> => {
    const result = editing ? await update(editing.id, values) : await create(values);
    if (!result.ok) return result.error ?? 'error.save';
    toast.success(
      editing
        ? t('pages.toast.saved', { title: result.page?.title })
        : t('pages.toast.created', { title: result.page?.title })
    );
    return null;
  };

  const deletePage = async (page: ISitePage) => {
    const result = await remove(page.id);
    if (!result.ok) {
      toast.error(t(result.error ?? 'error.delete'));
      return false;
    }
    toast.success(t('pages.toast.deleted', { title: page.title }));
    return true;
  };

  const counts = useMemo(
    () => ({
      all: pages.length,
      published: pages.filter(page => page.published).length,
      draft: pages.filter(page => !page.published).length,
    }),
    [pages]
  );

  return (
    <>
      <AdminPagesToolbar
        query={query}
        onQuery={setQuery}
        filter={filter}
        onFilter={setFilter}
        counts={counts}
        showFilter={pages.length > 0}
        onCreate={openCreate}
      />
      <AdminPagesBody
        all={pages.length}
        visible={visible}
        loading={loading}
        loaded={loaded}
        error={Boolean(error)}
        onRetry={() => void load()}
        onCreate={openCreate}
        onOpen={item => void openEdit(item)}
      />
      <AdminPageFormDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        mode={mode}
        page={editing}
        loadError={loadError}
        saving={saving}
        onSubmit={submit}
        onDelete={deletePage}
      />
    </>
  );
};
