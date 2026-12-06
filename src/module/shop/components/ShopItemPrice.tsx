import { Button } from '@ui/shad-cn/components/button.tsx';
import { Field, FieldDescription, FieldLabel } from '@ui/shad-cn/components/field.tsx';
import { Input } from '@ui/shad-cn/components/input.tsx';
import { Plus, Trash2 } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { ItemForm } from '../hooks/use.item.form';
import type { IShopItemMeta } from '../hooks/use.item.meta';
import { SHOP_PRICE_MODES, type ShopPriceMode } from '../item.types';
import { ShopPriceField } from './ShopPriceField';
import { ShopSelect } from './ShopSelect';

/** Products: fewest pieces per order and price tiers (Shopware-style). */
const TIERS_MAX = 10;
const digits = (value: string) => value.replace(/\D/g, '');

export const ShopItemPrice: React.FC<{ editor: ItemForm; meta: IShopItemMeta }> = ({
  editor,
  meta,
}) => {
  const { t } = useTranslation('shop');
  const { form, set, errorOf } = editor;
  const isProduct = form.type === 'product';
  const fromPackages = form.type === 'service' && form.packages.list.length > 0;
  const fallback = meta.taxRates.find(rate => rate.isDefault)?.name;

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
      {!fromPackages && (isProduct || form.priceMode !== 'on_request') && (
        <ShopPriceField
          id="shop-item-price"
          label={t('items.price')}
          placeholder="0,00"
          value={form.price}
          error={errorOf('price')}
          onChange={value => set('price', value)}
        />
      )}
      {isProduct && (
        <>
          <Field>
            <FieldLabel htmlFor="shop-item-min-quantity">{t('items.minQuantity')}</FieldLabel>
            <Input
              id="shop-item-min-quantity"
              inputMode="numeric"
              value={form.minQuantity}
              aria-invalid={errorOf('minQuantity') ? true : undefined}
              onChange={event => set('minQuantity', digits(event.target.value))}
            />
            <FieldDescription>{t('items.minQuantityHint')}</FieldDescription>
          </Field>
          <div className="flex flex-col gap-2">
            <FieldLabel>{t('items.tiers')}</FieldLabel>
            <FieldDescription>{t('items.tiersHint')}</FieldDescription>
            {form.priceTiers.map((tier, index) => (
              <div key={index} className="grid grid-cols-[6rem_1fr_auto] items-end gap-2">
                <Field>
                  <FieldLabel htmlFor={`shop-item-tier-qty-${index}`}>
                    {t('items.tierFrom')}
                  </FieldLabel>
                  <Input
                    id={`shop-item-tier-qty-${index}`}
                    inputMode="numeric"
                    value={tier.fromQuantity}
                    onChange={event =>
                      set(
                        'priceTiers',
                        form.priceTiers.map((row, i) =>
                          i === index ? { ...row, fromQuantity: digits(event.target.value) } : row
                        )
                      )
                    }
                  />
                </Field>
                <ShopPriceField
                  id={`shop-item-tier-price-${index}`}
                  label={t('items.tierPrice')}
                  placeholder="0,00"
                  value={tier.price}
                  onChange={value =>
                    set(
                      'priceTiers',
                      form.priceTiers.map((row, i) =>
                        i === index ? { ...row, price: value } : row
                      )
                    )
                  }
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-md"
                  aria-label={t('items.tierRemove')}
                  onClick={() =>
                    set(
                      'priceTiers',
                      form.priceTiers.filter((_, i) => i !== index)
                    )
                  }
                >
                  <Trash2 />
                </Button>
              </div>
            ))}
            <Button
              type="button"
              variant="outline"
              disabled={form.priceTiers.length >= TIERS_MAX}
              onClick={() =>
                set('priceTiers', [...form.priceTiers, { fromQuantity: '', price: '' }])
              }
            >
              <Plus />
              {t('items.tierAdd')}
            </Button>
          </div>
        </>
      )}
      {meta.taxMode === 'vat' && (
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
            ...meta.taxRates.map(rate => ({ value: rate.id, label: rate.name })),
          ]}
          error={errorOf('taxRateId')}
          onChange={value => set('taxRateId', value === 'default' ? null : value)}
        />
      )}
    </>
  );
};
