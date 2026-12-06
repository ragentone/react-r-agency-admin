import { Badge } from '@ui/shad-cn/components/badge.tsx';
import { Button } from '@ui/shad-cn/components/button.tsx';
import { Input } from '@ui/shad-cn/components/input.tsx';
import { ArrowDown, ArrowUp, Trash2 } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { type IShopImage, SHOP_IMAGE_ALT_MAX } from '../image.types';

export const ShopImageRow: React.FC<{
  image: IShopImage;
  index: number;
  count: number;
  onAlt: (alt: string) => void;
  onMove: (to: number) => void;
  onRemove: () => void;
}> = ({ image, index, count, onAlt, onMove, onRemove }) => {
  const { t } = useTranslation('shop');
  const actions = [
    { key: 'up', icon: ArrowUp, disabled: index === 0, run: () => onMove(index - 1) },
    { key: 'down', icon: ArrowDown, disabled: index === count - 1, run: () => onMove(index + 1) },
    { key: 'remove', icon: Trash2, disabled: false, run: onRemove },
  ];
  return (
    <li className="flex gap-3 border-b border-border/50 py-3">
      <img
        src={image.url}
        alt={image.alt}
        className="size-24 shrink-0 rounded-xl border border-border/50 object-cover"
      />
      <div className="min-w-0 flex-1 space-y-2">
        <Input
          size="xl"
          value={image.alt}
          maxLength={SHOP_IMAGE_ALT_MAX}
          placeholder={t('images.alt')}
          aria-label={t('images.alt')}
          onChange={event => onAlt(event.target.value)}
          className="h-11 rounded-xl border-border/50 text-base"
        />
        <div className="flex items-center gap-1">
          {index === 0 && count > 1 && <Badge variant="secondary">{t('images.cover')}</Badge>}
          <span className="flex-1" />
          {actions.map(({ key, icon: Icon, disabled, run }) => (
            <Button
              key={key}
              type="button"
              variant="ghost"
              size="icon-xl"
              className="rounded-full"
              disabled={disabled}
              aria-label={t(`images.${key}`, { number: index + 1 })}
              onClick={run}
            >
              <Icon className="size-4" />
            </Button>
          ))}
        </div>
      </div>
    </li>
  );
};
