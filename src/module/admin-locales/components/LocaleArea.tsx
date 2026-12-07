import { Button } from '@ui/shad-cn/components/button.tsx';
import { Plus } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { AdminPage } from '../../admin/ui/AdminPage';
import { AdminPanel } from '../../admin/ui/AdminPanel';
import { LocaleAdminApi } from '../api';
import { useLocales } from '../use.locales';
import { type ILocaleDraft, LocaleConfigDrawer } from './LocaleConfigDrawer';
import { LocaleCreateDrawer } from './LocaleCreateDrawer';
import { LocaleTable } from './LocaleTable';

/** Languages as a table; a row opens the config drawer. Changes are saved with its footer button. */
export const LocaleArea: React.FC = () => {
  const { t } = useTranslation('admin-locales');
  const admin = useLocales();
  const [busy, setBusy] = useState(false);
  const [editing, setEditing] = useState<string | null>(null);
  const [draft, setDraft] = useState<ILocaleDraft>({});
  const [creating, setCreating] = useState(false);
  /** Bumped on every open, so the create form starts empty. */
  const [createKey, setCreateKey] = useState(0);

  const createLocale = async (code: string, name: string, timezone: string) => {
    setBusy(true);
    const result = await LocaleAdminApi.create(code, name, timezone);
    setBusy(false);
    if (!result.ok) {
      toast.error(t(result.error ?? 'error.unknown'));
      return;
    }
    toast.success(t('saved'));
    setCreating(false);
    admin.reload();
  };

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

  const removeLocale = async () => {
    if (!editingLocale) return;
    setBusy(true);
    const result = await LocaleAdminApi.remove(editingLocale.code);
    setBusy(false);
    if (!result.ok) {
      toast.error(t(result.error ?? 'error.unknown'));
      return;
    }
    toast.success(t('deleted'));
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
      <AdminPanel
        title={t('languages')}
        action={
          <Button
            variant="outline"
            size="icon-lg"
            aria-label={t('newLanguage')}
            title={t('newLanguage')}
            onClick={() => {
              setCreateKey(key => key + 1);
              setCreating(true);
            }}
          >
            <Plus />
          </Button>
        }
      >
        {content}
      </AdminPanel>
      <LocaleCreateDrawer
        key={createKey}
        open={creating}
        busy={busy}
        existing={admin.locales.map(locale => locale.code)}
        onOpenChange={setCreating}
        onCreate={(code, name, timezone) => void createLocale(code, name, timezone)}
      />
      <LocaleConfigDrawer
        locale={editingLocale}
        draft={draft}
        busy={busy}
        dirty={dirty}
        onDraft={setDraft}
        onSave={() => void save()}
        onDelete={() => void removeLocale()}
        onOpenChange={open => {
          if (!open) setEditing(null);
        }}
      />
    </AdminPage>
  );
};
