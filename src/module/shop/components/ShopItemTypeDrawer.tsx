import { AppDrawer } from '@ui/patterns/drawer';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { ShopItemType } from '../item.types';
import { ShopItemTypePicker } from './ShopItemTypePicker';

/** First step of a new article. */
export const ShopItemTypeDrawer: React.FC<{
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onPick: (type: ShopItemType) => void;
}> = ({ open, onOpenChange, onPick }) => {
  const { t } = useTranslation('shop');
  return (
    <AppDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={t('items.add')}
      size="auto"
      hideFooter
      bodyClassName="px-0 pt-0"
    >
      <ShopItemTypePicker onPick={onPick} />
    </AppDrawer>
  );
};
