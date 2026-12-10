import { useNavigate } from '@tanstack/react-router';
import { AdminConfirm, AdminLoadState } from '@ui/admin-kit';
import { AppFormDrawer } from '@ui/patterns';
import { Skeleton } from '@ui/shad-cn/components/skeleton.tsx';
import { Save } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { PageImageSessionProvider, usePageImageSession } from '../blocks/utils/image.session';
import { usePageForm } from '../hooks/use.page.form';
import { valuesToSubmit } from '../page-form';
import type { ISitePage, ISitePageValues } from '../types';
import { PageDiscardDialog } from './PageDiscardDialog';
import { PageFormActions } from './PageFormActions';
import { PageFormTabs } from './PageFormTabs';

export interface IAdminPageFormDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** `create` = new page, `edit` = `page` (null while it is loading). */
  mode: 'create' | 'edit';
  page: ISitePage | null;
  /** Loading the page failed – translation key. */
  loadError?: string | null;
  saving: boolean;
  /** Returns an error translation key, or null on success. */
  onSubmit: (values: ISitePageValues) => Promise<string | null>;
  onDelete: (page: ISitePage) => Promise<boolean>;
  /** Show the "view page" link (off when the drawer is opened on the page itself). */
  showViewLink?: boolean;
}

/** Create / edit a dynamic page (drawer from the right) incl. discard and delete confirm. */
export const AdminPageFormDrawer: React.FC<IAdminPageFormDrawerProps> = ({
  open,
  onOpenChange,
  mode,
  page,
  loadError,
  saving,
  onSubmit,
  onDelete,
  showViewLink = true,
}) => {
  const { t } = useTranslation('admin-site');
  const navigate = useNavigate();
  const form = usePageForm({ open, mode, page, loadError });
  /** Uploads of this editing session – unsaved ones are deleted again on the server. */
  const images = usePageImageSession();
  /** Close request while there are unsaved changes (+ what to do after). */
  const [confirmDiscard, setConfirmDiscard] = useState<{ then?: () => void } | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const { values, errors } = form;

  /** Returns true when saved (drawer closed). */
  const save = async (): Promise<boolean> => {
    form.setTouched(true);
    if (errors.invalid || saving || !form.ready) return false;
    const error = await onSubmit(valuesToSubmit(values));
    if (error) {
      form.setServerError(error);
      return false;
    }
    // Saved: uploads the saved blocks don't use (replaced / removed) go.
    images.commit({ blocks: values.blocks, seoImage: values.seoImage });
    onOpenChange(false);
    return true;
  };

  /** Closes for real: every upload of this session goes, then `then` (e.g. navigate). */
  const discardAndClose = (then?: () => void) => {
    setConfirmDiscard(null);
    images.cancel();
    onOpenChange(false);
    then?.();
  };

  /** Every way out (X, swipe, Escape, view link): unsaved changes → ask first. */
  const requestClose = (then?: () => void) => {
    if (saving) return;
    if (form.dirty) setConfirmDiscard({ then });
    else discardAndClose(then);
  };

  const saveFromDialog = async () => {
    const then = confirmDiscard?.then;
    const saved = await save();
    setConfirmDiscard(null);
    if (saved) then?.();
  };

  const deleteConfirmed = async () => {
    if (!page || !(await onDelete(page))) return;
    images.cancel();
    onOpenChange(false);
  };

  let body: React.ReactNode;
  if (loadError) body = <AdminLoadState error={t(loadError)} onRetry={() => requestClose()} />;
  else if (form.loadingPage) {
    body = (
      <div className="space-y-5 px-4 py-5 sm:px-6" aria-busy="true">
        <Skeleton className="h-12 w-full rounded-xl" />
        <Skeleton className="h-12 w-full rounded-xl" />
        <Skeleton className="h-20 w-full rounded-xl" />
        <Skeleton className="h-64 w-full rounded-xl" />
      </div>
    );
  } else {
    body = (
      <PageImageSessionProvider session={images}>
        <PageFormTabs mode={mode} page={page} form={form} saving={saving} images={images} />
      </PageImageSessionProvider>
    );
  }

  return (
    <AppFormDrawer
      open={open}
      onOpenChange={next => (next ? onOpenChange(true) : requestClose())}
      title={mode === 'edit' ? t('pages.form.editTitle') : t('pages.form.createTitle')}
      description={t('pages.form.description')}
      closeLabel={t('pages.form.cancel')}
      submitLabel={mode === 'edit' ? t('pages.form.save') : t('pages.form.create')}
      submitDisabled={!form.ready || (form.touched && errors.invalid)}
      busy={saving}
      // Edit: save icon in the header. New page: only "General" and a big button in the footer.
      submitPlacement={mode === 'edit' ? 'header' : 'footer'}
      submitIcon={mode === 'edit' ? <Save aria-hidden="true" /> : undefined}
      action={
        page && (
          <PageFormActions
            page={page}
            saving={saving}
            showViewLink={showViewLink}
            onView={to => requestClose(() => void navigate({ to }))}
            onDelete={() => setConfirmDelete(true)}
          />
        )
      }
      onSubmit={event => {
        event.preventDefault();
        void save();
      }}
      bodyClassName="px-0 pt-0"
      contentProps={{ className: 'max-w-180' }}
    >
      {body}
      <PageDiscardDialog
        open={confirmDiscard !== null}
        mode={mode}
        saving={saving}
        canSave={!errors.invalid}
        onSave={() => void saveFromDialog()}
        onDiscard={() => discardAndClose(confirmDiscard?.then)}
        onKeep={() => setConfirmDiscard(null)}
      />
      {page && (
        <AdminConfirm
          open={confirmDelete}
          onOpenChange={setConfirmDelete}
          title={t('pages.delete.title')}
          description={t('pages.delete.description', { title: page.title })}
          confirmLabel={t('pages.delete.confirm')}
          destructive={true}
          onConfirm={deleteConfirmed}
        />
      )}
    </AppFormDrawer>
  );
};
