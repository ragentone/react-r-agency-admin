import { AppDrawer } from '@ui/patterns/drawer';
import { Field, FieldLabel } from '@ui/shad-cn/components/field.tsx';
import { Switch } from '@ui/shad-cn/components/switch.tsx';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { ILocaleItem } from '../types';
import { LocaleZoneSelect } from './LocaleZoneSelect';

/** Config of one language: on or off, and its time zone. Each change saves right away. */
export const LocaleConfigDrawer: React.FC<{
  locale: ILocaleItem | null;
  busy: boolean;
  onOpenChange: (open: boolean) => void;
  onToggle: (active: boolean) => void;
  onTimezone: (zone: string) => void;
}> = ({ locale, busy, onOpenChange, onToggle, onTimezone }) => {
  const { t } = useTranslation('admin-locales');
  return (
    <AppDrawer
      open={locale !== null}
      onOpenChange={onOpenChange}
      title={locale ? `${locale.name} (${locale.code})` : ''}
      size="auto"
    >
      {locale && (
        <div className="flex flex-col gap-6 p-4">
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span className="text-body font-bold">{t('active')}</span>
              <span className="text-caption text-muted-foreground">
                {locale.isBase ? t('baseHint') : t('activeHint')}
              </span>
            </div>
            <Switch
              checked={locale.active}
              disabled={busy || locale.isBase}
              aria-label={t('active')}
              onCheckedChange={onToggle}
            />
          </div>
          <Field>
            <FieldLabel>{t('column.zone')}</FieldLabel>
            <LocaleZoneSelect
              value={locale.timezone}
              disabled={busy}
              label={t('column.zone')}
              onChange={onTimezone}
            />
          </Field>
        </div>
      )}
    </AppDrawer>
  );
};
