import { Button } from '@ui/shad-cn/components/button.tsx';
import { X } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

interface IScreenshotPreviewProps {
  image: string;
  disabled?: boolean;
  onRemove: () => void;
}

export const ScreenshotPreview: React.FC<IScreenshotPreviewProps> = ({
  image,
  disabled,
  onRemove,
}) => {
  const { t } = useTranslation('admin-planning');
  return (
    <div className="relative w-fit max-w-full">
      <img
        src={image}
        alt={t('field.screenshot')}
        className="max-h-72 max-w-full rounded-lg border border-border/50"
      />
      <Button
        type="button"
        size="icon-sm"
        variant="secondary"
        className="absolute top-2 right-2"
        disabled={disabled}
        aria-label={t('ticket.detach')}
        onClick={onRemove}
      >
        <X aria-hidden />
      </Button>
    </div>
  );
};
