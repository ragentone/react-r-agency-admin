import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@ui/shad-cn/components/collapsible.tsx';
import { Input } from '@ui/shad-cn/components/input.tsx';
import { Switch } from '@ui/shad-cn/components/switch.tsx';
import { ChevronRight } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { sanitizeDigits } from '../price.input';
import { centsToText, textToCents } from '../variant.money';
import type { IShopVariantRow } from '../variant.types';
import { PriceInput } from './PriceInput';

/** One variant as a tree node: the row shows name and state, opening it shows price and stock. */
export const ShopItemVariantRow: React.FC<{
  variant: IShopVariantRow;
  label: string;
  busy: boolean;
  onSave: (
    values: Pick<IShopVariantRow, 'price' | 'stock' | 'active'>
  ) => Promise<{ ok: boolean; error?: string }>;
}> = ({ variant, label, busy, onSave }) => {
  const { t } = useTranslation('shop');
  const [open, setOpen] = useState(false);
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
    <li>
      <Collapsible open={open} onOpenChange={setOpen}>
        <div className="flex items-center gap-2 rounded-md px-2 hover:bg-accent/50">
          <CollapsibleTrigger className="flex min-h-11 min-w-0 flex-1 items-center gap-2 text-left">
            <ChevronRight
              className={`size-4 shrink-0 text-muted-foreground transition-transform ${open ? 'rotate-90' : ''}`}
              aria-hidden="true"
            />
            <span className="min-w-0">
              <span className="block truncate font-bold">{label || variant.number}</span>
              <span className="block text-caption text-muted-foreground tabular-nums">
                {variant.number}
              </span>
            </span>
          </CollapsibleTrigger>
          <Switch
            checked={variant.active}
            disabled={busy}
            aria-label={t('variants.active')}
            onCheckedChange={active => void save({ price, stock, active })}
          />
        </div>
        <CollapsibleContent className="duration-150 data-[ending-style]:h-0 data-[starting-style]:h-0">
          <div className="grid grid-cols-2 gap-3 px-2 pt-2 pb-3 pl-8">
            <label className="space-y-1">
              <span className="text-caption text-muted-foreground">{t('variants.price')}</span>
              <PriceInput
                id={`variant-price-${variant.id}`}
                value={price}
                onChange={setPrice}
                onBlur={() => void save({ price, stock, active: variant.active })}
                placeholder={t('variants.pricePlaceholder')}
                disabled={busy}
                className="h-9"
              />
            </label>
            <label className="space-y-1">
              <span className="text-caption text-muted-foreground">{t('variants.stock')}</span>
              <Input
                size="xl"
                inputMode="numeric"
                placeholder={t('variants.unlimited')}
                value={stock}
                disabled={busy}
                className="h-9 tabular-nums"
                onChange={event => setStock(sanitizeDigits(event.target.value))}
                onBlur={() => void save({ price, stock, active: variant.active })}
              />
            </label>
            {error && (
              <p role="alert" className="col-span-2 text-caption text-destructive">
                {error}
              </p>
            )}
          </div>
        </CollapsibleContent>
      </Collapsible>
    </li>
  );
};
