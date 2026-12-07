import { Button } from '@ui/shad-cn/components/button.tsx';
import { Field, FieldLabel } from '@ui/shad-cn/components/field.tsx';
import { Switch } from '@ui/shad-cn/components/switch.tsx';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { TextBlockAdminApi } from '../api';

/** Runtime cache of the blocks: on or off, and a warm-up that loads all blocks into it. */
export const TextBlockCacheSwitch: React.FC = () => {
  const { t } = useTranslation('text-blocks');
  const [enabled, setEnabled] = useState(false);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let alive = true;
    void TextBlockAdminApi.cache.get().then(result => {
      if (!alive) return;
      setLoading(false);
      if (result.ok) setEnabled(result.data);
      else toast.error(t(result.error));
    });
    return () => {
      alive = false;
    };
  }, [t]);

  const change = async (next: boolean) => {
    setBusy(true);
    const result = await TextBlockAdminApi.cache.set(next);
    setBusy(false);
    if (!result.ok) {
      toast.error(t(result.error));
      return;
    }
    setEnabled(result.data);
  };

  const warm = async () => {
    setBusy(true);
    const result = await TextBlockAdminApi.cache.warm();
    setBusy(false);
    if (!result.ok) {
      toast.error(t(result.error));
      return;
    }
    toast.success(t('cache.warmed', { count: result.data }));
  };

  return (
    <div className="flex flex-col gap-4">
      <Field orientation="horizontal" className="items-center justify-between gap-3">
        <div className="flex flex-col gap-1">
          <FieldLabel htmlFor="text-block-cache">{t('cache.label')}</FieldLabel>
          <span className="text-caption text-muted-foreground">{t('cache.hint')}</span>
        </div>
        <Switch
          id="text-block-cache"
          checked={enabled}
          disabled={loading || busy}
          onCheckedChange={next => void change(next)}
        />
      </Field>
      <Button
        variant="outline"
        className="h-12 self-start rounded-xl border-border/50 font-bold"
        disabled={!enabled || loading || busy}
        onClick={() => void warm()}
      >
        {t('cache.warm')}
      </Button>
    </div>
  );
};
