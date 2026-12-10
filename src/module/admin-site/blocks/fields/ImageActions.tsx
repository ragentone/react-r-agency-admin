import { Button } from '@ui/shad-cn/components/button.tsx';
import { ImagePlus, Loader2, SlidersHorizontal, X } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

interface IImageActionsProps {
  busy: boolean;
  disabled?: boolean;
  /** Missing = no editor offered. */
  onEdit?: () => void;
  onReplace: () => void;
  onRemove: () => void;
}

/** Buttons on top of a block image: edit, replace, remove. */
export const ImageActions: React.FC<IImageActionsProps> = ({
  busy,
  disabled,
  onEdit,
  onReplace,
  onRemove,
}) => {
  const { t } = useTranslation('admin-site');
  return (
    <div className="absolute top-2 right-2 flex gap-1.5">
      {onEdit && (
        <Button
          type="button"
          size="sm"
          pill
          variant="secondary"
          onClick={onEdit}
          disabled={disabled || busy}
          className="bg-background/90 shadow-sm backdrop-blur"
        >
          <SlidersHorizontal aria-hidden="true" />
          {t('blocks.field.imageEdit')}
        </Button>
      )}
      <Button
        type="button"
        size="sm"
        pill
        variant="secondary"
        onClick={onReplace}
        disabled={disabled || busy}
        className="bg-background/90 shadow-sm backdrop-blur"
      >
        {busy ? (
          <Loader2 className="animate-spin" aria-hidden="true" />
        ) : (
          <ImagePlus aria-hidden="true" />
        )}
        {t('blocks.field.imageReplace')}
      </Button>
      <Button
        type="button"
        size="icon-sm"
        pill
        variant="secondary"
        onClick={onRemove}
        disabled={disabled || busy}
        aria-label={t('blocks.field.imageRemove')}
        className="bg-background/90 shadow-sm backdrop-blur"
      >
        <X />
      </Button>
    </div>
  );
};
