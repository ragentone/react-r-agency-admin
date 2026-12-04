import { AppDrawer } from '@ui/patterns/drawer';
import { Button } from '@ui/shad-cn/components/button.tsx';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { SHOP_BLOCK_ICONS } from '../block.icons';
import { SHOP_BLOCK_TYPES, type ShopBlockType } from '../block.types';

export const ShopBlockTypeDrawer: React.FC<{
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onPick: (type: ShopBlockType) => void;
}> = ({ open, onOpenChange, onPick }) => {
  const { t } = useTranslation('shop');
  return (
    <AppDrawer open={open} onOpenChange={onOpenChange} title={t('home.add')} size="auto" hideFooter>
      <div className="grid grid-cols-2 gap-3 pb-4 sm:grid-cols-3">
        {SHOP_BLOCK_TYPES.filter(type => type !== 'listing').map(type => {
          const Icon = SHOP_BLOCK_ICONS[type];
          return (
            <Button
              key={type}
              type="button"
              variant="outline"
              className="h-22 flex-col gap-2 rounded-xl border-border/50"
              onClick={() => onPick(type)}
            >
              <Icon className="size-5" />
              {t(`home.types.${type}`)}
            </Button>
          );
        })}
      </div>
    </AppDrawer>
  );
};
