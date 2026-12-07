import { AppDrawer } from '@ui/patterns/drawer';
import { Button } from '@ui/shad-cn/components/button.tsx';
import { Field, FieldLabel } from '@ui/shad-cn/components/field.tsx';
import React, { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { COUNTRIES, countryNameOf } from './countries';
import { englishNameOf, nativeNameOf } from './languages';
import { LocaleZoneSelect } from './LocaleZoneSelect';
import { OptionSelect } from './OptionSelect';

interface IProps {
  open: boolean;
  busy: boolean;
  existing: string[];
  onOpenChange: (open: boolean) => void;
  onCreate: (code: string, name: string, timezone: string) => void;
}

/** New language: country, then its language (asked when there are several), inheritance, zone. */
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
      COUNTRIES.map(item => ({
        code: item.code,
        languages: item.languages.filter(code => !existing.includes(code)),
      }))
        .filter(item => item.languages.length > 0)
        .map(item => ({
          value: item.code,
          label: countryNameOf(item.code, uiLocale),
          hint: item.code,
          languages: item.languages,
        }))
        .sort((a, b) => a.label.localeCompare(b.label, uiLocale)),
    [existing, uiLocale]
  );

  const current = countries.find(item => item.value === country);
  const languageOptions = (current?.languages ?? []).map(code => ({
    value: code,
    label: nativeNameOf(code),
    hint: `${englishNameOf(code)} · ${code}`,
  }));
  // One language left: it is picked automatically.
  const language = languageOptions.length === 1 ? languageOptions[0].value : picked;

  return (
    <AppDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={t('newLanguage')}
      size="auto"
      locked={busy}
      footer={
        <Button
          size="xl"
          fullWidth
          isLoading={busy}
          disabled={!language || busy}
          onClick={() => onCreate(language, nativeNameOf(language), zone)}
        >
          {t('create')}
        </Button>
      }
    >
      <div className="flex flex-col gap-6 p-4">
        <p className="text-caption text-muted-foreground">{t('createHint')}</p>
        <Field>
          <FieldLabel>{t('countryLabel')}</FieldLabel>
          <OptionSelect
            label={t('countryLabel')}
            value={country}
            options={countries}
            placeholder={t('pickCountry')}
            searchPlaceholder={t('countrySearch')}
            emptyText={t('countryEmpty')}
            disabled={busy}
            onChange={value => {
              setCountry(value);
              setPicked('');
            }}
          />
        </Field>
        {languageOptions.length > 1 && (
          <Field>
            <FieldLabel>{t('languageLabel')}</FieldLabel>
            <OptionSelect
              label={t('languageLabel')}
              value={language}
              options={languageOptions}
              placeholder={t('pickLanguage')}
              searchPlaceholder={t('languageSearch')}
              emptyText={t('languageEmpty')}
              disabled={busy}
              onChange={setPicked}
            />
          </Field>
        )}
        <Field>
          <FieldLabel>{t('column.zone')}</FieldLabel>
          <LocaleZoneSelect
            value={zone}
            disabled={busy}
            label={t('column.zone')}
            onChange={setZone}
          />
        </Field>
      </div>
    </AppDrawer>
  );
};
