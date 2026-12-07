import { Button } from '@ui/shad-cn/components/button.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { AdminPage } from '../../admin/ui/AdminPage';
import { AdminPanel } from '../../admin/ui/AdminPanel';
import { LocaleAdminApi } from '../api';
import { useLocales } from '../use.locales';
import { LocaleRow } from './LocaleRow';
import { LocaleTimezone } from './LocaleTimezone';

/** Languages with their switches, and the time zone of the platform. */
export const LocaleArea: React.FC = () => {
  const { t } = useTranslation('admin-locales');
  const admin = useLocales();
  const [busy, setBusy] = useState<string | null>(null);

  const toggle = async (code: string, active: boolean) => {
    setBusy(code);
    const result = await LocaleAdminApi.setActive(code, active);
    setBusy(null);
    if (!result.ok) {
      toast.error(t(result.error));
      return;
    }
    toast.success(t('saved'));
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
    content = (
      <div className="flex flex-col gap-3">
        {admin.locales.map(locale => (
          <LocaleRow
            key={locale.code}
            locale={locale}
            busy={busy === locale.code}
            onToggle={active => void toggle(locale.code, active)}
          />
        ))}
      </div>
    );
  }

  return (
    <AdminPage slot="admin-locales">
      <AdminPanel title={t('languages')}>{content}</AdminPanel>
      <AdminPanel title={t('timezone.title')}>
        {!admin.loading && !admin.error && (
          <LocaleTimezone value={admin.timezone} onSaved={admin.reload} />
        )}
      </AdminPanel>
    </AdminPage>
  );
};
