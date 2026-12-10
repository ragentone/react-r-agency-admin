import React from 'react';
import { useTranslation } from 'react-i18next';

import { ChoiceField, ItemsField, TextAreaField, TextField, UrlField } from '../fields/BlockFields';
import { ImageField } from '../fields/ImageField';
import { emptyCard, type ICardsBlockData, SITE_PAGE_CARDS_MAX } from '../types';
import { fieldSetter } from './editor.helpers';
import { AltField, type IEditorProps } from './MediaEditorFields';

export const CardsBlockEditor: React.FC<IEditorProps<ICardsBlockData>> = ({
  data,
  onChange,
  disabled,
}) => {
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
      <ChoiceField
        label={t('blocks.cards.columns')}
        value={data.columns}
        options={['1', '2', '3'] as const}
        onChange={set('columns')}
        text={value => t('blocks.cards.columnsValue', { count: Number(value) })}
        disabled={disabled}
      />
      <ItemsField
        label={t('blocks.cards.items')}
        items={data.items}
        onChange={set('items')}
        create={emptyCard}
        max={SITE_PAGE_CARDS_MAX}
        title={item => item.title || t('blocks.cards.item')}
        addLabel={t('blocks.cards.add')}
        disabled={disabled}
        render={(item, update) => (
          <>
            <ImageField
              label={t('blocks.field.imageOptional')}
              value={item.imageUrl}
              onChange={imageUrl => update({ ...item, imageUrl })}
              aspect="aspect-video"
              disabled={disabled}
            />
            {item.imageUrl && (
              <AltField
                value={item.alt}
                onChange={alt => update({ ...item, alt })}
                disabled={disabled}
              />
            )}
            <TextField
              label={t('blocks.field.title')}
              value={item.title}
              onChange={title => update({ ...item, title })}
              max={120}
              disabled={disabled}
            />
            <TextAreaField
              label={t('blocks.field.text')}
              value={item.text}
              onChange={text => update({ ...item, text })}
              max={500}
              disabled={disabled}
            />
            <UrlField
              label={t('blocks.field.linkUrl')}
              value={item.linkUrl}
              onChange={linkUrl => update({ ...item, linkUrl })}
              disabled={disabled}
            />
            {item.linkUrl && (
              <TextField
                label={t('blocks.field.linkLabel')}
                hint={t('blocks.cards.linkHint')}
                value={item.linkLabel}
                onChange={linkLabel => update({ ...item, linkLabel })}
                max={60}
                disabled={disabled}
              />
            )}
          </>
        )}
      />
    </>
  );
};

export { ImageBlockEditor, SplitBlockEditor } from './ImageSplitEditors';
export { AltField } from './MediaEditorFields';
