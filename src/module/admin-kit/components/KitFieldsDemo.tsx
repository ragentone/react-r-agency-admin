import {
  AdminButton,
  AdminCheckBox,
  AdminInput,
  AdminPanel,
  AdminSelect,
  AdminSwitch,
  AdminTextArea,
} from '@ui/admin-kit';
import { Plus, Trash2 } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { KIT_SELECT_OPTIONS } from './kit.demo.data';

/** Buttons and form fields in all states: normal, error, disabled. */
export const KitFieldsDemo: React.FC = () => {
  const { t } = useTranslation('admin-kit');
  const [name, setName] = useState('');
  const [text, setText] = useState('');
  const [country, setCountry] = useState('de');
  const [city, setCity] = useState('');
  const [news, setNews] = useState(true);
  const [terms, setTerms] = useState(false);
  const [busy, setBusy] = useState(false);

  const fakeSave = () => {
    setBusy(true);
    window.setTimeout(() => setBusy(false), 1200);
  };

  return (
    <div className="flex flex-col gap-4 md:gap-6">
      <AdminPanel title={t('fields.buttons')}>
        <div className="flex flex-wrap items-center gap-2">
          <AdminButton icon={<Plus className="size-4" />}>{t('fields.primary')}</AdminButton>
          <AdminButton variant="outline">{t('fields.secondary')}</AdminButton>
          <AdminButton variant="secondary">{t('fields.quiet')}</AdminButton>
          <AdminButton variant="ghost">{t('fields.ghost')}</AdminButton>
          <AdminButton variant="destructive" icon={<Trash2 className="size-4" />}>
            {t('fields.delete')}
          </AdminButton>
          <AdminButton variant="destructive-outline">{t('fields.deleteQuiet')}</AdminButton>
          <AdminButton loading={busy} onClick={fakeSave}>
            {t('fields.loading')}
          </AdminButton>
          <AdminButton disabled>{t('fields.disabled')}</AdminButton>
        </div>
      </AdminPanel>

      <AdminPanel title={t('fields.inputs')}>
        <div className="grid gap-4 md:grid-cols-2">
          <AdminInput
            label={t('fields.name')}
            description={t('fields.nameHint')}
            value={name}
            onChange={event => setName(event.target.value)}
            required
          />
          <AdminInput
            label={t('fields.nameError')}
            defaultValue="x"
            error={t('fields.errorText')}
          />
          <AdminInput label={t('fields.disabled')} defaultValue="–" disabled />
          <AdminSelect
            label={t('fields.country')}
            value={country}
            options={KIT_SELECT_OPTIONS}
            onChange={setCountry}
          />
          <AdminSelect
            label={t('fields.countrySearch')}
            value={city}
            options={KIT_SELECT_OPTIONS}
            onChange={setCity}
            placeholder={t('fields.pick')}
            searchable
          />
          <AdminSelect
            label={t('fields.countryError')}
            value=""
            options={KIT_SELECT_OPTIONS}
            onChange={() => undefined}
            placeholder={t('fields.pick')}
            error={t('fields.errorText')}
          />
        </div>
        <div className="mt-4">
          <AdminTextArea
            label={t('fields.message')}
            value={text}
            maxLength={300}
            onChange={event => setText(event.target.value)}
          />
        </div>
      </AdminPanel>

      <AdminPanel title={t('fields.toggles')}>
        <div className="flex flex-col divide-y divide-border/50">
          <AdminSwitch
            checked={news}
            onChange={setNews}
            label={t('fields.switch')}
            description={t('fields.switchHint')}
          />
          <AdminSwitch
            checked={false}
            onChange={() => undefined}
            label={t('fields.disabled')}
            disabled
          />
          <AdminCheckBox checked={terms} onChange={setTerms} label={t('fields.checkbox')} />
          <AdminCheckBox
            checked
            onChange={() => undefined}
            label={t('fields.disabled')}
            description={t('fields.switchHint')}
            disabled
          />
        </div>
      </AdminPanel>
    </div>
  );
};
