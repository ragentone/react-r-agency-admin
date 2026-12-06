import { Button } from '@ui/shad-cn/components/button.tsx';
import { Field, FieldDescription, FieldLabel } from '@ui/shad-cn/components/field.tsx';
import { Input } from '@ui/shad-cn/components/input.tsx';
import { Plus, Trash2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import type { ItemForm } from '../hooks/use.item.form';
import { ShopPriceField } from './ShopPriceField';

/** Products: fewest pieces per order and price tiers (Shopware-style). */
const TIERS_MAX = 10;
const digits = (value: string) => value.replace(/\D/g, '');

export const ShopItemTiers = ({ editor }: { editor: ItemForm }) => {
  const { t } = useTranslation('shop');
  const { form, set, errorOf } = editor;
  const setTier = (index: number, patch: Partial<(typeof form.priceTiers)[number]>) =>
    set(
      'priceTiers',
      form.priceTiers.map((row, i) => (i === index ? { ...row, ...patch } : row))
    );

  return (
    <>
      <Field>
        <FieldLabel htmlFor="shop-item-min-quantity">{t('items.minQuantity')}</FieldLabel>
        <Input
          size="xl"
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
              <FieldLabel htmlFor={`shop-item-tier-qty-${index}`}>{t('items.tierFrom')}</FieldLabel>
              <Input
                size="xl"
                id={`shop-item-tier-qty-${index}`}
                inputMode="numeric"
                value={tier.fromQuantity}
                onChange={event => setTier(index, { fromQuantity: digits(event.target.value) })}
              />
            </Field>
            <ShopPriceField
              id={`shop-item-tier-price-${index}`}
              label={t('items.tierPrice')}
              placeholder="0,00"
              value={tier.price}
              onChange={value => setTier(index, { price: value })}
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
          onClick={() => set('priceTiers', [...form.priceTiers, { fromQuantity: '', price: '' }])}
        >
          <Plus />
          {t('items.tierAdd')}
        </Button>
      </div>
    </>
  );
};
