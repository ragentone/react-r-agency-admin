import { Switch } from '@ui/shad-cn/components/switch.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { centsToText, textToCents } from '../variant.money';
import type { IShopVariantRow } from '../variant.types';
import { ShopField } from './ShopField';

/** One generated variant: price, stock and state. Saved on blur and on switch. */
export const ShopItemVariantRow: React.FC<{
  variant: IShopVariantRow;
  label: string;
  busy: boolean;
  onSave: (
    values: Pick<IShopVariantRow, 'price' | 'stock' | 'active'>
  ) => Promise<{ ok: boolean; error?: string }>;
}> = ({ variant, label, busy, onSave }) => {
  const { t } = useTranslation('shop');
  const [price, setPrice] = useState(centsToText(variant.price));
  const [stock, setStock] = useState(variant.stock === null ? '' : String(variant.stock));
  const [error, setError] = useState<string | null>(null);

  const save = async (next: { price: string; stock: string; active: boolean }) => {
    const cents = textToCents(next.price);
    const count = next.stock.trim() === '' ? null : Number(next.stock);
    if (cents === 'invalid') {
      setError(t('variants.invalidPrice'));
      return;
    }
    if (count !== null && (!Number.isInteger(count) || count < 0)) {
      setError(t('variants.invalidStock'));
      return;
    }
    setError(null);
    const result = await onSave({ price: cents, stock: count, active: next.active });
    if (!result.ok) setError(t(result.error ?? 'error.unknown'));
  };

  return (
    <div className="space-y-3 py-3">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="truncate text-body font-bold">{label || variant.number}</div>
          <div className="text-caption text-muted-foreground tabular-nums">{variant.number}</div>
        </div>
        <Switch
          checked={variant.active}
          disabled={busy}
          aria-label={t('variants.active')}
          onCheckedChange={active => void save({ price, stock, active })}
        />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <ShopField
          id={`shop-variant-price-${variant.id}`}
          label={t('variants.price')}
          inputMode="decimal"
          placeholder={t('variants.pricePlaceholder')}
          value={price}
          onChange={setPrice}
          onBlur={() => void save({ price, stock, active: variant.active })}
        />
        <ShopField
          id={`shop-variant-stock-${variant.id}`}
          label={t('variants.stock')}
          inputMode="numeric"
          placeholder={t('variants.unlimited')}
          value={stock}
          onChange={setStock}
          onBlur={() => void save({ price, stock, active: variant.active })}
        />
      </div>
      {error && (
        <p role="alert" className="text-caption text-destructive">
          {error}
        </p>
      )}
    </div>
  );
};
