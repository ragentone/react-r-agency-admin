import { AdminField, AdminSearchSelect } from '@ui/admin-kit';
import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

import { zonesOf } from './zones';

/** Time zone of one language: searchable list. Picking a zone only sets the draft. */
export const LocaleZoneSelect: React.FC<{
  value: string;
  disabled: boolean;
  onChange: (zone: string) => void;
}> = ({ value, disabled, onChange }) => {
  const { t } = useTranslation('admin-locales');
  const options = useMemo(
    () => zonesOf(value).map(zone => ({ value: zone, label: zone })),
    [value]
  );
  return (
    <AdminField id="locale-zone" label={t('column.zone')}>
      <AdminSearchSelect
        id="locale-zone"
        value={value}
        options={options}
        disabled={disabled}
        aria-label={t('column.zone')}
        searchPlaceholder={t('zoneSearch')}
        emptyText={t('zoneEmpty')}
        onChange={onChange}
      />
    </AdminField>
  );
};
