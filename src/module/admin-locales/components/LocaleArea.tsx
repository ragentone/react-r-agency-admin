import { Button } from '@ui/shad-cn/components/button.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { AdminPage } from '../../admin/ui/AdminPage';
import { AdminPanel } from '../../admin/ui/AdminPanel';
import { LocaleAdminApi } from '../api';
import { useLocales } from '../use.locales';
import { LocaleConfigDrawer } from './LocaleConfigDrawer';
import { LocaleTable } from './LocaleTable';

/** Languages as a table; a row opens the config drawer with the switch and the time zone. */
export const LocaleArea: React.FC = () => {
  const { t } = useTranslation('admin-locales');
  const admin = useLocales();
  const [busy, setBusy] = useState<string | null>(null);
  const [editing, setEditing] = useState<string | null>(null);

  // Runs one change for one language; errors are translated, success reloads the list.
  const change = async (code: string, run: () => Promise<{ ok: boolean; error?: string }>) => {
    setBusy(code);
    const result = await run();
    setBusy(null);
    if (!result.ok) {
      toast.error(t(result.error ?? 'error.unknown'));
      return;
    }
    toast.success(t('saved'));
    admin.reload();
  };

  const editingLocale = admin.locales.find(locale => locale.code === editing) ?? null;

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
    content = <LocaleTable locales={admin.locales} onOpen={setEditing} />;
  }

  return (
    <AdminPage slot="admin-locales">
      <AdminPanel title={t('languages')}>{content}</AdminPanel>
      <LocaleConfigDrawer
        locale={editingLocale}
        busy={busy === editing}
        onOpenChange={open => {
          if (!open) setEditing(null);
        }}
        onToggle={active =>
          editing && void change(editing, () => LocaleAdminApi.setActive(editing, active))
        }
        onTimezone={zone =>
          editing && void change(editing, () => LocaleAdminApi.setTimezone(editing, zone))
        }
      />
    </AdminPage>
  );
};
