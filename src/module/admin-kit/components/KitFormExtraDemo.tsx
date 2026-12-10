import {
  AdminChoice,
  AdminColorField,
  AdminDatePicker,
  AdminHtmlEditor,
  AdminMultiSelect,
  AdminPanel,
} from '@ui/admin-kit';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

const CATEGORIES = [
  { value: 'bike', label: 'Fahrrad' },
  { value: 'tools', label: 'Werkzeug' },
  { value: 'outdoor', label: 'Outdoor' },
  { value: 'home', label: 'Haushalt' },
];

/** Newer form blocks: multi select, colour, date and segmented choice. */
export const KitFormExtraDemo: React.FC = () => {
  const { t } = useTranslation('admin-kit');
  const [categories, setCategories] = useState<string[]>(['bike']);
  const [color, setColor] = useState('#111111');
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [view, setView] = useState('list');
  const [html, setHtml] = useState('<p>Beispieltext mit <strong>Formatierung</strong>.</p>');

  return (
    <AdminPanel title={t('fields.more')}>
      <div className="grid gap-4 sm:grid-cols-2">
        <AdminMultiSelect
          label={t('fields.multi')}
          description={t('fields.multiHint')}
          placeholder={t('fields.multiPick')}
          value={categories}
          onChange={setCategories}
          options={CATEGORIES}
        />
        <AdminColorField label={t('fields.color')} value={color} onChange={setColor} />
        <AdminDatePicker
          label={t('fields.date')}
          placeholder={t('fields.datePick')}
          title={t('fields.dateTitle')}
          value={date}
          onChange={setDate}
        />
        <AdminChoice
          label={t('fields.choice')}
          value={view}
          onChange={setView}
          options={[
            { value: 'list', label: t('fields.choiceList') },
            { value: 'grid', label: t('fields.choiceGrid') },
            { value: 'cards', label: t('fields.choiceCards') },
          ]}
        />
        <div className="sm:col-span-2">
          <AdminHtmlEditor
            label={t('fields.html')}
            value={html}
            onChange={setHtml}
            maxLength={500}
          />
        </div>
      </div>
    </AdminPanel>
  );
};
