import {
  AdminChoice,
  AdminColorField,
  AdminDatePicker,
  AdminFileUpload,
  AdminHtmlEditor,
  AdminMultiSelect,
  AdminPanel,
  AdminRadio,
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
  const [shipping, setShipping] = useState('standard');
  const [files, setFiles] = useState<string[]>([]);
  const [html, setHtml] = useState('<p>Beispieltext mit <strong>Formatierung</strong>.</p>');

  return (
    <div className="flex flex-col gap-4 md:gap-6">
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
      <AdminPanel title={t('fields.choiceBlock')}>
        <div className="grid gap-4 sm:grid-cols-2">
          <AdminRadio
            label={t('fields.radio')}
            value={shipping}
            onChange={setShipping}
            options={[
              {
                value: 'standard',
                label: t('fields.radioStandard'),
                description: t('fields.radioStandardHint'),
              },
              {
                value: 'express',
                label: t('fields.radioExpress'),
                description: t('fields.radioExpressHint'),
              },
            ]}
          />
          <AdminFileUpload
            label={t('fields.file')}
            hint={t('fields.fileHint')}
            accept={{ 'application/zip': ['.zip'] }}
            onFilesChange={files => setFiles(files.map(file => file.name))}
            description={files.length ? files.join(', ') : undefined}
          />
        </div>
      </AdminPanel>
    </div>
  );
};
