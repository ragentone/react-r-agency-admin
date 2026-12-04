import React from 'react';
import { useTranslation } from 'react-i18next';

import { SHOP_ITEM_TYPES, type ShopItemType } from '../item.types';
import { ShopRow } from './ShopRow';

/** First step for a new article; the type cannot be changed later. */
export const ShopItemTypePicker: React.FC<{ onPick: (type: ShopItemType) => void }> = ({
  onPick,
}) => {
  const { t } = useTranslation('shop');
  return (
    <div>
      <p className="px-4 py-3 text-caption text-muted-foreground">{t('items.pickType')}</p>
      {SHOP_ITEM_TYPES.map(type => (
        <ShopRow
          key={type}
          title={t(`items.types.${type}`)}
          value={t(`items.typeHints.${type}`)}
          onClick={() => onPick(type)}
        />
      ))}
    </div>
  );
};
