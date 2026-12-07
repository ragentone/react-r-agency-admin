import React from 'react';
import { useTranslation } from 'react-i18next';

import type { ItemForm } from '../hooks/use.item.form';
import type { IShopItemMeta } from '../hooks/use.item.meta';
import { SHOP_PRICE_MODES, type ShopPriceMode } from '../item.types';
import { grossToNet, netToGross } from '../price.net';
import { ShopItemTiers } from './ShopItemTiers';
import { ShopPriceField } from './ShopPriceField';
import { ShopSelect } from './ShopSelect';

export const ShopItemPrice: React.FC<{ editor: ItemForm; meta: IShopItemMeta }> = ({
  editor,
  meta,
}) => {
  const { t } = useTranslation('shop');
  const { form, set, errorOf } = editor;
  const isProduct = form.type === 'product';
  const fromPackages = form.type === 'service' && form.packages.list.length > 0;
  const vat = meta.taxMode === 'vat';
  const fallback = meta.taxRates.find(rate => rate.isDefault)?.name;
  const rateOf = (id: string | null) =>
    meta.taxRates.find(item => item.id === id)?.rate ??
    meta.taxRates.find(item => item.isDefault)?.rate ??
    0;
  const rate = rateOf(form.taxRateId);
  const netShown = form.priceInput === 'net' ? form.priceNet : grossToNet(form.price, rate);

  // Shopware: the field typed last keeps its value; the other one follows.
  const typeNet = (value: string) => {
    set('priceNet', value);
    set('priceInput', 'net');
    const gross = netToGross(value, rate);
    if (gross !== null) set('price', gross);
  };
  const typeGross = (value: string) => {
    set('price', value);
    set('priceInput', 'gross');
  };
  // A net price stays net when the tax rate changes; the gross price is recalculated.
  const changeTax = (id: string | null) => {
    set('taxRateId', id);
    if (form.priceInput !== 'net') return;
    const gross = netToGross(form.priceNet, rateOf(id));
    if (gross !== null) set('price', gross);
  };

  return (
    <>
      {fromPackages && <p className="text-body text-muted-foreground">{t('packages.priceHint')}</p>}
      {!isProduct && !fromPackages && (
        <ShopSelect
          id="shop-item-price-mode"
          label={t('items.priceMode')}
          value={form.priceMode}
          options={SHOP_PRICE_MODES.map(value => ({ value, label: t(`items.modes.${value}`) }))}
          onChange={value => set('priceMode', value as ShopPriceMode)}
        />
      )}
      {vat && (
        <ShopSelect
          id="shop-item-tax"
          label={t('items.tax')}
          value={form.taxRateId ?? 'default'}
          options={[
            {
              value: 'default',
              label: fallback
                ? t('items.taxDefaultName', { name: fallback })
                : t('items.taxDefault'),
            },
            ...meta.taxRates.map(item => ({ value: item.id, label: item.name })),
          ]}
          error={errorOf('taxRateId')}
          onChange={value => changeTax(value === 'default' ? null : value)}
        />
      )}
      {!fromPackages && (isProduct || form.priceMode !== 'on_request') && (
        <>
          {vat && (
            <ShopPriceField
              id="shop-item-price-net"
              label={t('items.priceNet')}
              placeholder="0,00"
              value={netShown}
              onChange={typeNet}
            />
          )}
          <ShopPriceField
            id="shop-item-price"
            label={vat ? t('items.priceGross') : t('items.price')}
            placeholder="0,00"
            value={form.price}
            error={errorOf('price')}
            onChange={typeGross}
          />
          {(isProduct || form.priceMode === 'fixed') && (
            <ShopPriceField
              id="shop-item-compare-price"
              label={t('items.compareAtPrice')}
              hint={t('items.compareAtHint')}
              placeholder="0,00"
              value={form.compareAtPrice}
              error={errorOf('compareAtPrice')}
              onChange={value => set('compareAtPrice', value)}
            />
          )}
        </>
      )}
      {isProduct && <ShopItemTiers editor={editor} />}
    </>
  );
};
