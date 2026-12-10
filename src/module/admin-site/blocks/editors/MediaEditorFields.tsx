import React from 'react';
import { useTranslation } from 'react-i18next';

import { TextField } from '../fields/BlockFields';
import { ImageField } from '../fields/ImageField';
import { type IEditableImageData } from '../types';

export interface IEditorProps<T> {
  data: T;
  onChange: (data: T) => void;
  disabled?: boolean;
}

/**
 * Image with non-destructive editing (crop, filters … – the original stays) and focus point,
 * same behaviour as the banner. Every upload is tracked by the editor's image session.
 */
export const EditableImageField = <T extends IEditableImageData>({
  label,
  hint,
  data,
  onChange,
  withFocus,
  aspect,
  disabled,
}: IEditorProps<T> & {
  label: string;
  hint?: string;
  /** Offer the focus point (only when the image is cropped). */
  withFocus: boolean;
  aspect?: string;
}) => (
  <ImageField
    label={label}
    hint={hint}
    value={data.imageUrl}
    aspect={aspect}
    onChange={url =>
      // New / removed image → no edit history, focus back to the centre.
      onChange({
        ...data,
        imageUrl: url,
        imageOriginal: '',
        imageEdit: null,
        focusX: 50,
        focusY: 50,
      })
    }
    original={data.imageOriginal}
    editState={data.imageEdit}
    onEdited={next => {
      // Focus only resets when crop / rotation changed the picture's geometry.
      const geometry = (state: Record<string, unknown> | null) =>
        JSON.stringify([state?.cropPercent, state?.transform, state?.aspectRatio]);
      const state = next.state as unknown as Record<string, unknown> | null;
      const moved = geometry(data.imageEdit) !== geometry(state);
      onChange({
        ...data,
        imageUrl: next.url,
        imageOriginal: next.original,
        imageEdit: state,
        ...(moved ? { focusX: 50, focusY: 50 } : {}),
      });
    }}
    focus={withFocus ? { x: data.focusX, y: data.focusY } : undefined}
    onFocusChange={
      withFocus ? focus => onChange({ ...data, focusX: focus.x, focusY: focus.y }) : undefined
    }
    disabled={disabled}
  />
);

/** Alt text with a gentle warning while it is missing. */
export const AltField: React.FC<{
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}> = ({ value, onChange, disabled }) => {
  const { t } = useTranslation('admin-site');
  return (
    <TextField
      label={t('blocks.field.alt')}
      hint={value.trim() ? t('blocks.field.altHint') : t('blocks.field.altMissing')}
      value={value}
      onChange={onChange}
      max={300}
      disabled={disabled}
    />
  );
};

/* ---------------------------------------------------------------- image */

export { useRatioText } from './use.ratio.text';
