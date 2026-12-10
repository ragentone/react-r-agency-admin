import React from 'react';
import { useTranslation } from 'react-i18next';

import {
  ChoiceField,
  TextAreaField,
  TextField,
  ToggleField,
  UrlField,
} from '../fields/BlockFields';
import { type IImageBlockData, IMAGE_RATIOS, type ISplitBlockData, SPLIT_RATIOS } from '../types';
import { RATIO_CLASS } from '../utils/image.utils';
import { fieldSetter } from './editor.helpers';
import { AltField, EditableImageField, type IEditorProps, useRatioText } from './MediaEditorFields';

export const ImageBlockEditor: React.FC<IEditorProps<IImageBlockData>> = ({
  data,
  onChange,
  disabled,
}) => {
  const { t } = useTranslation('admin-site');
  const ratioText = useRatioText();
  const set = fieldSetter(data, onChange);
  const cropped = data.ratio !== 'auto';
  return (
    <>
      <EditableImageField
        label={t('blocks.field.image')}
        data={data}
        onChange={onChange}
        withFocus={cropped}
        aspect={cropped ? RATIO_CLASS[data.ratio as keyof typeof RATIO_CLASS] : undefined}
        disabled={disabled}
      />
      {data.imageUrl && <AltField value={data.alt} onChange={set('alt')} disabled={disabled} />}
      <TextAreaField
        label={t('blocks.field.caption')}
        value={data.caption}
        onChange={set('caption')}
        max={300}
        rows={2}
        disabled={disabled}
      />
      <ChoiceField
        label={t('blocks.field.format')}
        value={data.ratio}
        options={IMAGE_RATIOS}
        onChange={set('ratio')}
        text={ratioText}
        disabled={disabled}
      />
      <ToggleField
        label={t('blocks.image.wide')}
        hint={t('blocks.image.wideHint')}
        value={data.wide}
        onChange={set('wide')}
        disabled={disabled}
      />
    </>
  );
};

/* ---------------------------------------------------------------- split */

export const SplitBlockEditor: React.FC<IEditorProps<ISplitBlockData>> = ({
  data,
  onChange,
  disabled,
}) => {
  const { t } = useTranslation('admin-site');
  const ratioText = useRatioText();
  const set = fieldSetter(data, onChange);
  return (
    <>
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
        max={1500}
        rows={5}
        disabled={disabled}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          label={t('blocks.field.buttonLabel')}
          value={data.buttonLabel}
          onChange={set('buttonLabel')}
          max={60}
          disabled={disabled}
        />
        <UrlField
          label={t('blocks.field.buttonUrl')}
          value={data.buttonUrl}
          onChange={set('buttonUrl')}
          disabled={disabled}
        />
      </div>
      <EditableImageField
        label={t('blocks.field.image')}
        data={data}
        onChange={onChange}
        withFocus
        aspect={RATIO_CLASS[data.ratio]}
        disabled={disabled}
      />
      {data.imageUrl && <AltField value={data.alt} onChange={set('alt')} disabled={disabled} />}
      <ChoiceField
        label={t('blocks.field.format')}
        value={data.ratio}
        options={SPLIT_RATIOS}
        onChange={set('ratio')}
        text={ratioText}
        disabled={disabled}
      />
      <ChoiceField
        label={t('blocks.split.imageSide')}
        value={data.imageSide}
        options={['left', 'right'] as const}
        onChange={set('imageSide')}
        text={value => t(`blocks.position.h.${value}`)}
        disabled={disabled}
      />
    </>
  );
};

/* ---------------------------------------------------------------- cards */
