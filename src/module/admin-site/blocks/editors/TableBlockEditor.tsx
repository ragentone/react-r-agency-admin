import React from 'react';
import { useTranslation } from 'react-i18next';

import { ChoiceField, TextField, ToggleField } from '../fields/BlockFields';
import { type ITableBlockData } from '../types';
import { TableGrid } from './TableGrid';
import { TableImport } from './TableImport';

export const TableEditor: React.FC<{
  data: ITableBlockData;
  onChange: (data: ITableBlockData) => void;
  disabled?: boolean;
}> = ({ data, onChange, disabled }) => {
  const { t } = useTranslation('admin-site');
  const set =
    <K extends keyof ITableBlockData>(key: K) =>
    (value: ITableBlockData[K]) =>
      onChange({ ...data, [key]: value });
  return (
    <>
      <TextField
        label={t('blocks.field.heading')}
        value={data.title}
        onChange={set('title')}
        max={150}
        disabled={disabled}
      />
      <div>
        <p className="mb-1.5 text-caption font-medium text-foreground">
          {t('blocks.table.content')}
        </p>
        <TableGrid data={data} onChange={onChange} disabled={disabled} />
      </div>
      <TableImport data={data} onChange={onChange} disabled={disabled} />
      <ChoiceField
        label={t('blocks.field.style')}
        value={data.variant}
        options={['striped', 'lines', 'grid'] as const}
        onChange={set('variant')}
        text={value => t(`blocks.table.variant.${value}`)}
        disabled={disabled}
      />
      <ChoiceField
        label={t('blocks.table.mobile')}
        value={data.mobile}
        options={['scroll', 'stack'] as const}
        onChange={set('mobile')}
        text={value => t(`blocks.table.mobileValue.${value}`)}
        disabled={disabled}
      />
      <ToggleField
        label={t('blocks.table.firstColumn')}
        hint={t('blocks.table.firstColumnHint')}
        value={data.firstColumn}
        onChange={set('firstColumn')}
        disabled={disabled}
      />
      <TextField
        label={t('blocks.table.caption')}
        hint={t('blocks.table.captionHint')}
        value={data.caption}
        onChange={set('caption')}
        max={300}
        disabled={disabled}
      />
    </>
  );
};
