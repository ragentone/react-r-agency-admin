import { useTranslation } from 'react-i18next';

import type { IShopItemSummary } from '../item.types';

/** Price of a list entry as text. */
export const useItemPrice = () => {
  const { t, i18n } = useTranslation('shop');
  const money = new Intl.NumberFormat(i18n.language, { style: 'currency', currency: 'EUR' });
  return (item: IShopItemSummary) => {
    if (item.priceMode === 'on_request') return t('items.modes.on_request');
    if (item.price === null) return t('items.noPrice');
    const amount = money.format(item.price / 100);
    return item.priceMode === 'fixed' ? amount : `${t(`items.modes.${item.priceMode}`)} ${amount}`;
  };
};
