import { Switch } from '@ui/shad-cn/components/switch.tsx';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { ShopItemView } from '../item.types';

/** Setting of one article: on the storefront it opens on its own page (Shopware, off) or in a drawer over the list (on). */
export const ShopItemViewField: React.FC<{
  value: ShopItemView;
  onChange: (value: ShopItemView) => void;
}> = ({ value, onChange }) => {
  const { t } = useTranslation('shop');
  return (
    <label className="flex min-h-14 cursor-pointer items-center gap-4">
      <span className="min-w-0 flex-1">
        <span className="block text-body font-bold">{t('itemView.label')}</span>
        <span className="block text-caption text-muted-foreground">
          {t(`itemView.${value}Hint`)}
        </span>
      </span>
      <Switch
        checked={value === 'drawer'}
        onCheckedChange={on => onChange(on ? 'drawer' : 'route')}
      />
    </label>
  );
};
