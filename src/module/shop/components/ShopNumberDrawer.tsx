import { AppFormDrawer } from '@ui/patterns/drawer';
import { Switch } from '@ui/shad-cn/components/switch.tsx';
import { ToggleGroup, ToggleGroupItem } from '@ui/shad-cn/components/toggle-group.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { SHOP_NUMBER_DIGITS } from '../const';
import type { ShopAdmin } from '../hooks/use.shop.admin';
import type { IShopNumberRange } from '../types';
import { formatShopNumber } from '../utils';
import { ShopField } from './ShopField';

export const ShopNumberDrawer: React.FC<{
  admin: ShopAdmin;
  range: IShopNumberRange;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}> = ({ admin, range, open, onOpenChange }) => {
  const { t } = useTranslation('shop');
  const [prefix, setPrefix] = useState(range.prefix);
  const [digits, setDigits] = useState(range.digits);
  const [withYear, setWithYear] = useState(range.withYear);
  const [next, setNext] = useState(String(range.next));
  const [error, setError] = useState<{ field?: string | null; key: string } | null>(null);
  const values = { prefix: prefix.trim(), digits, withYear, next: Number(next) };
  const valid = /^[A-Z]{1,6}$/.test(values.prefix) && /^[1-9]\d{0,7}$/.test(next);
  const errorOf = (field: string) => (error?.field === field ? t(error.key) : null);

  const submit = async () => {
    const result = await admin.saveNumber(range.key, values);
    if (result.ok) {
      toast.success(t('toast.saved'));
      onOpenChange(false);
      return;
    }
    const key = result.error ?? 'error.unknown';
    setError({ field: result.field, key });
    toast.error(t(key));
  };

  return (
    <AppFormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={t(`numbers.type.${range.key}`)}
      size="auto"
      busy={admin.saving}
      submitLabel={t('save')}
      submitDisabled={!valid}
      onSubmit={() => void submit()}
    >
      <div className="space-y-4 p-4">
        <p className="text-title font-bold tabular-nums" aria-live="polite">
          {valid ? formatShopNumber(values) : '–'}
        </p>
        <ShopField
          id="shop-prefix"
          label={t('numbers.prefix')}
          value={prefix}
          maxLength={6}
          error={errorOf('prefix')}
          onChange={value => setPrefix(value.toUpperCase())}
        />
        <ShopField
          id="shop-next"
          label={t('numbers.next')}
          hint={range.issued > 0 ? t('numbers.nextHint') : undefined}
          inputMode="numeric"
          value={next}
          error={errorOf('next')}
          onChange={value => {
            setNext(value);
            setError(null);
          }}
        />
        <div className="space-y-1.5">
          <p className="text-caption font-medium">{t('numbers.digits')}</p>
          <ToggleGroup
            type="single"
            variant="outline"
            aria-label={t('numbers.digits')}
            value={String(digits)}
            onValueChange={(value: string) => value && setDigits(Number(value))}
          >
            {SHOP_NUMBER_DIGITS.map(count => (
              <ToggleGroupItem key={count} value={String(count)} className="size-11">
                {count}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>
        <label className="flex min-h-14 cursor-pointer items-center justify-between gap-4">
          <span className="text-body font-bold">{t('numbers.withYear')}</span>
          <Switch checked={withYear} onCheckedChange={setWithYear} />
        </label>
      </div>
    </AppFormDrawer>
  );
};
