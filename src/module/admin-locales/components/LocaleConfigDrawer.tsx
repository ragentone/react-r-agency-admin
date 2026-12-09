import { AdminButton, AdminConfirm, AdminDetailDrawer, AdminSwitch } from '@ui/admin-kit';
import React, { useState } from 'react';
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
  onDelete: () => Promise<void>;
  onOpenChange: (open: boolean) => void;
}

/** Config of one language: on or off, and its time zone. Changes are saved with the drawer button. */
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
  const [confirming, setConfirming] = useState(false);
  const active = draft.active ?? locale?.active ?? false;
  const zone = draft.timezone ?? locale?.timezone ?? 'UTC';
  const removable =
    locale !== null && !locale.isBase && !DEFAULT_LOCALE_CODES.includes(locale.code);

  return (
    <>
      <AdminDetailDrawer
        open={locale !== null}
        onOpenChange={onOpenChange}
        title={locale ? `${locale.name} (${locale.code})` : ''}
        loaded={locale !== null}
        busy={busy}
        dirty={dirty}
        onSave={onSave}
        saveLabel={t('save')}
      >
        {locale && (
          <div className="flex flex-col gap-6">
            <AdminSwitch
              checked={active}
              disabled={busy || locale.isBase}
              label={t('active')}
              description={locale.isBase ? t('baseHint') : t('activeHint')}
              onChange={value => onDraft({ ...draft, active: value })}
            />
            <LocaleZoneSelect
              value={zone}
              disabled={busy}
              onChange={value => onDraft({ ...draft, timezone: value })}
            />
            {removable && (
              <AdminButton
                variant="destructive-outline"
                fullWidth
                disabled={busy}
                onClick={() => setConfirming(true)}
              >
                {t('deleteLanguage')}
              </AdminButton>
            )}
          </div>
        )}
      </AdminDetailDrawer>
      <AdminConfirm
        open={confirming}
        onOpenChange={setConfirming}
        title={t('deleteConfirm')}
        description={t('deleteHint')}
        confirmLabel={t('deleteLanguage')}
        destructive
        onConfirm={onDelete}
      />
    </>
  );
};
