import React from 'react';
import { useTranslation } from 'react-i18next';

import { ChoiceField, TextAreaField, TextField, UrlField } from '../fields/BlockFields';
import { type EditorProps, fieldSetter } from './editor.helpers';

export const NoticeEditor: React.FC<EditorProps<'notice'>> = ({ data, onChange, disabled }) => {
  const { t } = useTranslation('admin-site');
  const set = fieldSetter(data, onChange);
  return (
    <>
      <ChoiceField
        label={t('blocks.field.tone')}
        value={data.tone}
        options={['info', 'success', 'warning', 'danger'] as const}
        onChange={set('tone')}
        text={value => t(`blocks.notice.tone.${value}`)}
        disabled={disabled}
      />
      <TextField
        label={t('blocks.field.title')}
        value={data.title}
        onChange={set('title')}
        max={150}
        disabled={disabled}
      />
      <TextAreaField
        label={t('blocks.field.text')}
        value={data.text}
        onChange={set('text')}
        max={1000}
        disabled={disabled}
      />
    </>
  );
};

export const CtaEditor: React.FC<EditorProps<'cta'>> = ({ data, onChange, disabled }) => {
  const { t } = useTranslation('admin-site');
  const set = fieldSetter(data, onChange);
  return (
    <>
      <ChoiceField
        label={t('blocks.field.style')}
        value={data.variant}
        options={['brand', 'muted'] as const}
        onChange={set('variant')}
        text={value => t(`blocks.hero.variant.${value}`)}
        disabled={disabled}
      />
      <TextField
        label={t('blocks.field.title')}
        value={data.title}
        onChange={set('title')}
        max={150}
        disabled={disabled}
      />
      <TextAreaField
        label={t('blocks.field.text')}
        value={data.text}
        onChange={set('text')}
        max={500}
        disabled={disabled}
      />
      <TextField
        label={t('blocks.cta.primaryLabel')}
        value={data.primaryLabel}
        onChange={set('primaryLabel')}
        max={60}
        disabled={disabled}
      />
      <UrlField
        label={t('blocks.cta.primaryUrl')}
        value={data.primaryUrl}
        onChange={set('primaryUrl')}
        disabled={disabled}
      />
      <TextField
        label={t('blocks.cta.secondaryLabel')}
        value={data.secondaryLabel}
        onChange={set('secondaryLabel')}
        max={60}
        disabled={disabled}
      />
      <UrlField
        label={t('blocks.cta.secondaryUrl')}
        value={data.secondaryUrl}
        onChange={set('secondaryUrl')}
        disabled={disabled}
      />
    </>
  );
};
