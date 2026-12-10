import { PageBlockManager } from '@core/blocks/manager.ts';
import { type PageBlockField } from '@core/blocks/types.ts';
import React from 'react';
import { useTranslation } from 'react-i18next';

import {
  ChoiceField,
  TextAreaField,
  TextField,
  ToggleField,
  UrlField,
} from '../fields/BlockFields';
import { ImageField } from '../fields/ImageField';
import { type IAppBlock } from '../types';

/** One editor field of an app block (declared in `Core.blocks.register({ fields })`). */
const AppField: React.FC<{
  field: PageBlockField;
  value: unknown;
  onChange: (value: unknown) => void;
  disabled?: boolean;
}> = ({ field, value, onChange, disabled }) => {
  const { t } = useTranslation('admin-site');
  const label = t(field.label, { defaultValue: field.label });
  const text = typeof value === 'string' ? value : '';
  switch (field.kind) {
    case 'text':
      return (
        <TextField
          label={label}
          hint={field.hint ? t(field.hint, { defaultValue: field.hint }) : undefined}
          value={text}
          onChange={onChange}
          max={field.max}
          placeholder={field.placeholder}
          disabled={disabled}
        />
      );
    case 'textarea':
      return (
        <TextAreaField
          label={label}
          hint={field.hint ? t(field.hint, { defaultValue: field.hint }) : undefined}
          value={text}
          onChange={onChange}
          max={field.max}
          rows={field.rows}
          disabled={disabled}
        />
      );
    case 'url':
      return <UrlField label={label} value={text} onChange={onChange} disabled={disabled} />;
    case 'image':
      return (
        <ImageField
          label={label}
          hint={field.hint ? t(field.hint, { defaultValue: field.hint }) : undefined}
          value={text}
          onChange={onChange}
          disabled={disabled}
        />
      );
    case 'choice': {
      const options = field.options.map(option => option.value);
      return (
        <ChoiceField
          label={label}
          value={options.includes(text) ? text : (options[0] ?? '')}
          options={options}
          onChange={onChange}
          text={option => {
            const entry = field.options.find(item => item.value === option);
            return entry ? t(entry.label, { defaultValue: entry.label }) : option;
          }}
          disabled={disabled}
        />
      );
    }
    case 'toggle':
      return (
        <ToggleField
          label={label}
          hint={field.hint ? t(field.hint, { defaultValue: field.hint }) : undefined}
          value={value === true}
          onChange={onChange}
          disabled={disabled}
        />
      );
    default:
      return null;
  }
};

/** Settings of an app block – generic form from its registered `fields`. */
export const AppBlockEditor: React.FC<{
  block: IAppBlock;
  onChange: (block: IAppBlock) => void;
  disabled?: boolean;
}> = ({ block, onChange, disabled }) => {
  const { t } = useTranslation('admin-site');
  const definition = PageBlockManager.get(block.type);
  if (!definition) {
    return <p className="text-caption text-muted-foreground">{t('blocks.appMissing')}</p>;
  }
  if (!definition.fields.length) {
    return <p className="text-caption text-muted-foreground">{t('blocks.appNoSettings')}</p>;
  }
  return (
    <>
      {definition.fields.map(field => (
        <AppField
          key={field.key}
          field={field}
          value={block.data[field.key]}
          onChange={value => onChange({ ...block, data: { ...block.data, [field.key]: value } })}
          disabled={disabled}
        />
      ))}
    </>
  );
};
