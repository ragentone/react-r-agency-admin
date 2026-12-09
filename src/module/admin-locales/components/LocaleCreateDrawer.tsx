import { AdminDetailDrawer, AdminField, AdminSearchSelect } from '@ui/admin-kit';
import React, { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { COUNTRIES, countryNameOf } from './countries';
import { englishNameOf, nativeNameOf } from './languages';
import { LocaleZoneSelect } from './LocaleZoneSelect';

interface IProps {
  open: boolean;
  busy: boolean;
  existing: string[];
  onOpenChange: (open: boolean) => void;
  onCreate: (code: string, name: string, timezone: string) => void;
}

/** New language: country, then its language (asked when there are several), zone. Created inactive. */
export const LocaleCreateDrawer: React.FC<IProps> = ({
  open,
  busy,
  existing,
  onOpenChange,
  onCreate,
}) => {
  const { t, i18n } = useTranslation('admin-locales');
  const uiLocale = i18n.resolvedLanguage ?? 'en';
  const [country, setCountry] = useState('');
  const [picked, setPicked] = useState('');
  const [zone, setZone] = useState('UTC');

  // Countries with at least one language that is not created yet.
  const countries = useMemo(
    () =>
      COUNTRIES.filter(item => item.languages.some(code => !existing.includes(code)))
        .map(item => ({ value: item.code, label: countryNameOf(item.code, uiLocale) }))
        .sort((a, b) => a.label.localeCompare(b.label, uiLocale)),
    [existing, uiLocale]
  );

  const languageCodes = (COUNTRIES.find(item => item.code === country)?.languages ?? []).filter(
    code => !existing.includes(code)
  );
  const languageOptions = languageCodes.map(code => ({ value: code, label: nativeNameOf(code) }));
  // One language left: it is picked automatically.
  const language = languageOptions.length === 1 ? languageOptions[0].value : picked;

  return (
    <AdminDetailDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={t('newLanguage')}
      description={t('createHint')}
      loaded
      busy={busy}
      dirty={Boolean(language)}
      onSave={() => onCreate(language, nativeNameOf(language), zone)}
      saveLabel={t('create')}
    >
      <div className="flex flex-col gap-6">
        <AdminField id="locale-country" label={t('countryLabel')}>
          <AdminSearchSelect
            id="locale-country"
            value={country}
            options={countries}
            disabled={busy}
            aria-label={t('countryLabel')}
            placeholder={t('pickCountry')}
            searchPlaceholder={t('countrySearch')}
            emptyText={t('countryEmpty')}
            onChange={value => {
              setCountry(value);
              setPicked('');
            }}
          />
        </AdminField>
        {languageOptions.length > 1 && (
          <AdminField id="locale-language" label={t('languageLabel')}>
            <AdminSearchSelect
              id="locale-language"
              value={language}
              options={languageOptions.map(option => ({
                ...option,
                label: `${option.label} · ${englishNameOf(option.value)}`,
              }))}
              disabled={busy}
              aria-label={t('languageLabel')}
              placeholder={t('pickLanguage')}
              searchPlaceholder={t('languageSearch')}
              emptyText={t('languageEmpty')}
              onChange={setPicked}
            />
          </AdminField>
        )}
        <LocaleZoneSelect value={zone} disabled={busy} onChange={setZone} />
      </div>
    </AdminDetailDrawer>
  );
};
