import { Button } from '@ui/shad-cn/components/button.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { AdminPage } from '../../admin/ui/AdminPage';
import { AdminPanel } from '../../admin/ui/AdminPanel';
import { LocaleAdminApi } from '../api';
import { useLocales } from '../use.locales';
import { type ILocaleDraft, LocaleConfigDrawer } from './LocaleConfigDrawer';
import { LocaleTable } from './LocaleTable';

/** Languages as a table; a row opens the config drawer. Changes are saved with its footer button. */
export const LocaleArea: React.FC = () => {
  const { t } = useTranslation('admin-locales');
  const admin = useLocales();
  const [busy, setBusy] = useState(false);
  const [editing, setEditing] = useState<string | null>(null);
  const [draft, setDraft] = useState<ILocaleDraft>({});

  const editingLocale = admin.locales.find(locale => locale.code === editing) ?? null;
  const nextActive = editingLocale ? (draft.active ?? editingLocale.active) : false;
  const nextZone = editingLocale ? (draft.timezone ?? editingLocale.timezone) : '';
  const dirty =
    editingLocale !== null &&
    (nextActive !== editingLocale.active || nextZone !== editingLocale.timezone);

  const open = (code: string) => {
    setDraft({});
    setEditing(code);
  };

  const save = async () => {
    if (!editingLocale || !dirty) return;
    const code = editingLocale.code;
    setBusy(true);
    let result: { ok: boolean; error?: string } = { ok: true };
    if (nextActive !== editingLocale.active) {
      result = await LocaleAdminApi.setActive(code, nextActive);
    }
    if (result.ok && nextZone !== editingLocale.timezone) {
      result = await LocaleAdminApi.setTimezone(code, nextZone);
    }
    setBusy(false);
    if (!result.ok) {
      toast.error(t(result.error ?? 'error.unknown'));
      return;
    }
    toast.success(t('saved'));
    setEditing(null);
    admin.reload();
  };

  let content: React.ReactNode;
  if (admin.loading) content = <p className="text-body text-muted-foreground">{t('loading')}</p>;
  else if (admin.error) {
    content = (
      <div role="alert" className="flex flex-col items-start gap-3">
        <p className="text-body text-muted-foreground">{t('error.load')}</p>
        <Button className="font-bold" onClick={admin.retry}>
          {t('retry')}
        </Button>
      </div>
    );
  } else {
    content = <LocaleTable locales={admin.locales} onOpen={open} />;
  }

  return (
    <AdminPage slot="admin-locales">
      <AdminPanel title={t('languages')}>{content}</AdminPanel>
      <LocaleConfigDrawer
        locale={editingLocale}
        draft={draft}
        busy={busy}
        dirty={dirty}
        onDraft={setDraft}
        onSave={() => void save()}
        onOpenChange={open => {
          if (!open) setEditing(null);
        }}
      />
    </AdminPage>
  );
};
