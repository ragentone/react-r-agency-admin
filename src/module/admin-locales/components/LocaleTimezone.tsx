import { Button } from '@ui/shad-cn/components/button.tsx';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@ui/shad-cn/components/select.tsx';
import React, { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { LocaleAdminApi } from '../api';

/** All IANA time zones the browser knows, the saved one always included. */
const zonesOf = (current: string): string[] => {
  const intl = Intl as unknown as { supportedValuesOf?: (key: string) => string[] };
  const known = intl.supportedValuesOf?.('timeZone') ?? [];
  return known.includes(current) || !current ? known : [current, ...known];
};

/** The platform time zone: dates in mails and text blocks use it. */
export const LocaleTimezone: React.FC<{ value: string; onSaved: () => void }> = ({
  value,
  onSaved,
}) => {
  const { t } = useTranslation('admin-locales');
  const [selected, setSelected] = useState(value);
  const [saving, setSaving] = useState(false);
  const zones = useMemo(() => zonesOf(value), [value]);

  const now = useMemo(() => {
    try {
      return new Intl.DateTimeFormat('de-DE', {
        timeZone: selected,
        dateStyle: 'medium',
        timeStyle: 'short',
      }).format(new Date());
    } catch {
      return '';
    }
  }, [selected]);

  const save = async () => {
    setSaving(true);
    const result = await LocaleAdminApi.setTimezone(selected);
    setSaving(false);
    if (!result.ok) {
      toast.error(t(result.error));
      return;
    }
    toast.success(t('saved'));
    onSaved();
  };

  return (
    <div className="flex flex-col gap-3">
      <p className="text-caption text-muted-foreground">{t('timezone.hint')}</p>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Select value={selected} onValueChange={setSelected}>
          <SelectTrigger className="h-12 rounded-xl border-border/50 sm:max-w-sm">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="max-h-72">
            {zones.map(zone => (
              <SelectItem key={zone} value={zone}>
                {zone}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button
          className="h-12 font-bold sm:ml-auto"
          disabled={saving || selected === value}
          onClick={() => void save()}
        >
          {t('timezone.save')}
        </Button>
      </div>
      {now && (
        <p className="text-caption text-muted-foreground">{t('timezone.now', { time: now })}</p>
      )}
    </div>
  );
};
