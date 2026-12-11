import { AdminInput, AdminNotice, AdminSection, AdminSwitch } from '@ui/admin-kit';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { BRAND_MAINTENANCE_TEXT_MAX } from '../const';
import { isoToLocalInput, localInputToIso } from '../utils/maintenance.date';

/** Maintenance mode of one instance: visitors see a maintenance page, signed-in admins pass. */
export const MaintenanceSection: React.FC<{
  enabled: boolean;
  text: string;
  until: string | null;
  onEnabled: (value: boolean) => void;
  onText: (value: string) => void;
  onUntil: (value: string | null) => void;
}> = ({ enabled, text, until, onEnabled, onText, onUntil }) => {
  const { t } = useTranslation('admin-frontend');
  return (
    <AdminSection title={t('maintenance.section')} description={t('maintenance.hint')}>
      <AdminSwitch
        checked={enabled}
        label={t('maintenance.enabled')}
        description={t('maintenance.enabledHint')}
        onChange={onEnabled}
      />
      {enabled && <AdminNotice tone="warning" description={t('maintenance.activeNotice')} />}
      <AdminInput
        id="maintenance-text"
        label={t('maintenance.text')}
        description={t('maintenance.textHint')}
        placeholder={t('maintenance.textPlaceholder')}
        value={text}
        maxLength={BRAND_MAINTENANCE_TEXT_MAX}
        onChange={event => onText(event.target.value)}
      />
      <AdminInput
        id="maintenance-until"
        type="datetime-local"
        label={t('maintenance.until')}
        description={t('maintenance.untilHint')}
        value={isoToLocalInput(until)}
        onChange={event => onUntil(localInputToIso(event.target.value))}
      />
    </AdminSection>
  );
};
