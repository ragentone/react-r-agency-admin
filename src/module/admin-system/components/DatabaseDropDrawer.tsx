import { withSudo } from '@core/security';
import { AppDrawer } from '@ui/patterns';
import { Button } from '@ui/shad-cn/components/button.tsx';
import { Input } from '@ui/shad-cn/components/input.tsx';
import { Loader2, Trash2 } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { SystemApi } from '../api';

interface Props {
  /** Tables to drop; empty = closed. */
  names: string[];
  database: string;
  onClose: () => void;
  onDropped: (names: string[]) => void;
}

/** Last question before dropping: the tables and the database name to type. */
export const DatabaseDropDrawer: React.FC<Props> = ({ names, database, onClose, onDropped }) => {
  const { t } = useTranslation('admin-system');
  const [confirm, setConfirm] = useState('');
  const [busy, setBusy] = useState(false);

  const close = () => {
    setConfirm('');
    onClose();
  };

  const drop = async () => {
    setBusy(true);
    const result = await withSudo(() => SystemApi.dbDrop(names, confirm));
    setBusy(false);
    // Confirmation cancelled: keep the question open.
    if (result.error === 'sudo_required') return;
    if (!result.success) {
      toast.error(
        t(`system.database.drop.error.${result.error}`, {
          defaultValue: t('system.database.drop.error.unknown'),
        })
      );
      return;
    }
    const done = (result.results ?? []).filter(item => item.ok).map(item => item.name);
    if (done.length) toast.success(t('system.database.drop.done', { count: done.length }));
    for (const item of result.results ?? []) {
      if (item.ok) continue;
      const reason = item.error === 'referenced' ? 'referenced' : 'failed';
      toast.error(t(`system.database.drop.error.${reason}`, { name: item.name }));
    }
    onDropped(done);
    close();
  };

  return (
    <AppDrawer
      open={names.length > 0}
      onOpenChange={open => !open && !busy && close()}
      title={t('system.database.drop.title', { count: names.length })}
      autoHeight={true}
      footer={
        <Button
          size="xl"
          fullWidth
          variant="destructive"
          disabled={busy || confirm !== database}
          onClick={() => void drop()}
        >
          {busy ? <Loader2 className="size-4 animate-spin" /> : <Trash2 className="size-4" />}
          {t('system.database.drop.confirm')}
        </Button>
      }
    >
      <div className="flex flex-col gap-3">
        <p className="text-caption text-muted-foreground">{t('system.database.drop.text')}</p>
        <ul className="max-h-48 overflow-y-auto rounded-xl border border-border/50 px-3 py-2">
          {names.map(name => (
            <li key={name} className="break-all py-0.5 font-mono text-caption">
              {name}
            </li>
          ))}
        </ul>
        <label className="flex flex-col gap-1.5 text-body">
          {t('system.database.drop.type', { name: database })}
          <Input
            value={confirm}
            onChange={event => setConfirm(event.target.value)}
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            className="border-border/50"
          />
        </label>
      </div>
    </AppDrawer>
  );
};
