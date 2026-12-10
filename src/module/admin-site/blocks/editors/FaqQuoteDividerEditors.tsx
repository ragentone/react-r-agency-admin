import React from 'react';
import { useTranslation } from 'react-i18next';

import { ChoiceField, ItemsField, TextAreaField, TextField } from '../fields/BlockFields';
import { emptyFaqItem, SITE_PAGE_FAQ_MAX } from '../types';
import { type EditorProps, fieldSetter } from './editor.helpers';

export const FaqEditor: React.FC<EditorProps<'faq'>> = ({ data, onChange, disabled }) => {
  const { t } = useTranslation('admin-site');
  const set = fieldSetter(data, onChange);
  return (
    <>
      <TextField
        label={t('blocks.field.heading')}
        value={data.title}
        onChange={set('title')}
        max={150}
        disabled={disabled}
      />
      <ItemsField
        label={t('blocks.faq.items')}
        items={data.items}
        onChange={set('items')}
        create={emptyFaqItem}
        max={SITE_PAGE_FAQ_MAX}
        title={item => item.question || t('blocks.faq.item')}
        addLabel={t('blocks.faq.add')}
        disabled={disabled}
        render={(item, update) => (
          <>
            <TextField
              label={t('blocks.faq.question')}
              value={item.question}
              onChange={question => update({ ...item, question })}
              max={300}
              disabled={disabled}
            />
            <TextAreaField
              label={t('blocks.faq.answer')}
              value={item.answer}
              onChange={answer => update({ ...item, answer })}
              max={3000}
              rows={4}
              disabled={disabled}
            />
          </>
        )}
      />
    </>
  );
};

export const QuoteEditor: React.FC<EditorProps<'quote'>> = ({ data, onChange, disabled }) => {
  const { t } = useTranslation('admin-site');
  const set = fieldSetter(data, onChange);
  return (
    <>
      <TextAreaField
        label={t('blocks.quote.text')}
        value={data.text}
        onChange={set('text')}
        max={1000}
        rows={4}
        disabled={disabled}
      />
      <TextField
        label={t('blocks.quote.author')}
        value={data.author}
        onChange={set('author')}
        max={120}
        disabled={disabled}
      />
      <TextField
        label={t('blocks.quote.role')}
        value={data.role}
        onChange={set('role')}
        max={120}
        disabled={disabled}
      />
    </>
  );
};

export const DividerEditor: React.FC<EditorProps<'divider'>> = ({ data, onChange, disabled }) => {
  const { t } = useTranslation('admin-site');
  const set = fieldSetter(data, onChange);
  return (
    <>
      <ChoiceField
        label={t('blocks.field.style')}
        value={data.variant}
        options={['line', 'space'] as const}
        onChange={set('variant')}
        text={value => t(`blocks.divider.variant.${value}`)}
        disabled={disabled}
      />
      <ChoiceField
        label={t('blocks.field.spacing')}
        value={data.size}
        options={['sm', 'md', 'lg'] as const}
        onChange={set('size')}
        text={value => t(`blocks.size.${value}`)}
        disabled={disabled}
      />
    </>
  );
};
