import { ConfirmPopoverButton } from '@ui/components/ConfirmPopoverButton.tsx';
import { AppDrawer } from '@ui/patterns/drawer';
import { Button } from '@ui/shad-cn/components/button.tsx';
import { Field, FieldLabel } from '@ui/shad-cn/components/field.tsx';
import { Switch } from '@ui/shad-cn/components/switch.tsx';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { DEFAULT_LOCALE_CODES } from '../const';
import type { ILocaleItem } from '../types';
import { LocaleZoneSelect } from './LocaleZoneSelect';

/** Changes not saved yet. Only the fields the user touched are set. */
export interface ILocaleDraft {
  active?: boolean;
  timezone?: string;
}

interface IProps {
  locale: ILocaleItem | null;
  draft: ILocaleDraft;
  busy: boolean;
  dirty: boolean;
  onDraft: (draft: ILocaleDraft) => void;
  onSave: () => void;
  onDelete: () => void;
  onOpenChange: (open: boolean) => void;
}

/** Config of one language: on or off, and its time zone. Changes are saved with the footer button. */
export const LocaleConfigDrawer: React.FC<IProps> = ({
  locale,
  draft,
  busy,
  dirty,
  onDraft,
  onSave,
  onDelete,
  onOpenChange,
}) => {
  const { t } = useTranslation('admin-locales');
  const active = draft.active ?? locale?.active ?? false;
  const zone = draft.timezone ?? locale?.timezone ?? 'UTC';

  return (
    <AppDrawer
      open={locale !== null}
      onOpenChange={onOpenChange}
      title={locale ? `${locale.name} (${locale.code})` : ''}
      size="auto"
      locked={busy}
      footer={
        <Button size="xl" fullWidth isLoading={busy} disabled={!dirty || busy} onClick={onSave}>
          {t('save')}
        </Button>
      }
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
              checked={active}
              disabled={busy || locale.isBase}
              aria-label={t('active')}
              onCheckedChange={value => onDraft({ ...draft, active: value })}
            />
          </div>
          {!locale.isBase && !DEFAULT_LOCALE_CODES.includes(locale.code) && (
            <ConfirmPopoverButton
              type="button"
              variant="destructive-outline"
              size="xl"
              fullWidth
              side="top"
              confirmVariant="destructive"
              title={t('deleteConfirm')}
              description={t('deleteHint')}
              confirmLabel={t('deleteLanguage')}
              onConfirm={onDelete}
            >
              {t('deleteLanguage')}
            </ConfirmPopoverButton>
          )}
          <Field>
            <FieldLabel>{t('column.zone')}</FieldLabel>
            <LocaleZoneSelect
              value={zone}
              disabled={busy}
              label={t('column.zone')}
              onChange={value => onDraft({ ...draft, timezone: value })}
            />
          </Field>
        </div>
      )}
    </AppDrawer>
  );
};
