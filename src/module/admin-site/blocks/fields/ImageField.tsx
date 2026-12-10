import { cn } from '@ui/lib/utils';
import { Button } from '@ui/shad-cn/components/button.tsx';
import { Input } from '@ui/shad-cn/components/input.tsx';
import { Crosshair, ImagePlus, Link2, Loader2, Undo2 } from 'lucide-react';
import React, { useId, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { SITE_PAGE_IMAGE_ACCEPT } from '../../hooks/use.admin.page.image';
import { FocusPicker } from './FocusPicker';
import type { IImageFieldProps } from './image.field.types';
import { ImageActions } from './ImageActions';
import { useImageField } from './use.image.field';

const LABEL =
  'mb-1.5 flex items-center justify-between gap-2 text-caption font-medium text-foreground';

export type { IImageEditResult, IImageFieldProps } from './image.field.types';

/**
 * Block image: upload (shrunk in the browser first), replace, remove, optional external url
 * and focus point. Every upload is registered with the editor's image session, so images that
 * end up unsaved are deleted on the server again (see `image.session.tsx`).
 */
export const ImageField: React.FC<IImageFieldProps> = ({
  label,
  hint,
  disabled,
  value,
  onChange,
  aspect = 'aspect-[16/9]',
  focus,
  onFocusChange,
  original = '',
  editState = null,
  onEdited,
}) => {
  const { t } = useTranslation('admin-site');
  const input = useRef<HTMLInputElement>(null);
  const [showUrl, setShowUrl] = useState(false);
  const urlId = useId();
  const hintId = useId();
  const { busy, pick, edit, restore } = useImageField({
    value,
    original,
    editState,
    onChange,
    onEdited,
  });

  const openPicker = () => input.current?.click();
  const withFocus = Boolean(value && focus && onFocusChange);

  return (
    <div>
      <p className={LABEL}>{label}</p>
      <input
        ref={input}
        type="file"
        accept={SITE_PAGE_IMAGE_ACCEPT}
        className="hidden"
        onChange={e => {
          void pick(e.target.files?.[0]);
          e.target.value = '';
        }}
      />

      {value ? (
        <div
          className={cn(
            'relative overflow-hidden rounded-xl border border-border/50 bg-muted',
            // Focus mode: the whole image (no crop), so a tap maps 1:1 to image coordinates.
            withFocus ? 'flex justify-center' : aspect
          )}
        >
          <div className={cn('relative', withFocus ? 'w-fit' : 'size-full')}>
            <img
              src={value}
              alt=""
              draggable={false}
              className={cn(
                'select-none',
                withFocus
                  ? 'block max-h-[min(60dvh,26rem)] w-auto max-w-full'
                  : 'size-full object-cover'
              )}
            />
            {withFocus && focus && onFocusChange && (
              <FocusPicker
                focus={focus}
                onFocusChange={onFocusChange}
                disabled={disabled}
                describedBy={hintId}
              />
            )}
          </div>
          <ImageActions
            busy={busy}
            disabled={disabled}
            onEdit={onEdited ? () => void edit() : undefined}
            onReplace={openPicker}
            onRemove={() => onChange('')}
          />
        </div>
      ) : (
        <button
          type="button"
          onClick={openPicker}
          disabled={disabled || busy}
          className={cn(
            'flex w-full flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border/50 text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground disabled:opacity-50',
            aspect
          )}
        >
          {busy ? (
            <Loader2 className="size-6 animate-spin" aria-hidden="true" />
          ) : (
            <ImagePlus className="size-6" aria-hidden="true" />
          )}
          <span className="text-body font-semibold">
            {busy ? t('blocks.field.imageUploading') : t('blocks.field.imageUpload')}
          </span>
          <span className="text-caption">{t('blocks.field.imageFormats')}</span>
        </button>
      )}

      <div className="mt-1.5 flex items-start justify-between gap-2">
        <p id={hintId} className="text-caption text-muted-foreground">
          {withFocus ? t('blocks.hero.focusHint') : hint}
        </p>
        <Button
          type="button"
          variant="link"
          size="sm"
          onClick={() => setShowUrl(open => !open)}
          aria-expanded={showUrl}
          aria-controls={urlId}
          className="shrink-0 text-muted-foreground hover:text-foreground"
        >
          <Link2 aria-hidden="true" />
          {t('blocks.field.imageUrl')}
        </Button>
      </div>
      {value && original && onEdited && (
        <Button
          type="button"
          variant="link"
          size="sm"
          onClick={restore}
          disabled={disabled || busy}
          className="text-muted-foreground hover:text-foreground"
        >
          <Undo2 aria-hidden="true" />
          {t('blocks.field.imageRestore')}
        </Button>
      )}
      {withFocus && focus && (focus.x !== 50 || focus.y !== 50) && (
        <Button
          type="button"
          variant="link"
          size="sm"
          onClick={() => onFocusChange?.({ x: 50, y: 50 })}
          disabled={disabled}
          className="text-muted-foreground hover:text-foreground"
        >
          <Crosshair aria-hidden="true" />
          {t('blocks.hero.focusReset')}
        </Button>
      )}
      {showUrl && (
        <Input
          id={urlId}
          value={value}
          onChange={e => onChange(e.target.value.trim())}
          placeholder="https://…"
          inputMode="url"
          autoCapitalize="none"
          spellCheck={false}
          disabled={disabled}
          aria-label={t('blocks.field.imageUrl')}
          className="mt-1.5 h-11 rounded-xl text-base sm:text-body"
        />
      )}
    </div>
  );
};
