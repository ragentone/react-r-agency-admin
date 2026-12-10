import { useNavigate } from '@tanstack/react-router';
import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { sitePagePath } from '../const';
import type { ISitePage, ISitePageValues } from '../types';
import { useAdminPages } from './use.admin.pages';
import type { useSitePage } from './use.site.page';

/** Admin editing on the public page: open the editor drawer, save, delete. */
export const useSitePageEdit = (
  slug: string,
  replace: ReturnType<typeof useSitePage>['replace']
) => {
  const { t } = useTranslation('admin-site');
  const navigate = useNavigate();
  const { saving, fetchOne, update, remove } = useAdminPages();

  const [editOpen, setEditOpen] = useState(false);
  const [editing, setEditing] = useState<ISitePage | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const request = useRef(0);

  const openEdit = async (page: ISitePage) => {
    const id = ++request.current;
    setEditing(null);
    setLoadError(null);
    setEditOpen(true);
    // Fresh copy – the public one may be older than the last save of another admin.
    const result = await fetchOne(page.id);
    if (id !== request.current) return;
    if (result.ok && result.page) setEditing(result.page);
    else setLoadError(result.error ?? 'error.load');
  };

  const submit = async (values: ISitePageValues): Promise<string | null> => {
    if (!editing) return 'error.save';
    const result = await update(editing.id, values);
    if (!result.ok || !result.page) return result.error ?? 'error.save';
    toast.success(t('pages.toast.saved', { title: result.page.title }));
    replace(result.page);
    // New address → follow it (the old one no longer exists).
    if (result.page.slug !== slug) {
      void navigate({ to: sitePagePath(result.page.slug), replace: true });
    }
    return null;
  };

  const deletePage = async (page: ISitePage) => {
    const result = await remove(page.id);
    if (!result.ok) {
      toast.error(t(result.error ?? 'error.delete'));
      return false;
    }
    toast.success(t('pages.toast.deleted', { title: page.title }));
    void navigate({ to: '/', replace: true });
    return true;
  };

  return { editOpen, setEditOpen, editing, loadError, saving, openEdit, submit, deletePage };
};
