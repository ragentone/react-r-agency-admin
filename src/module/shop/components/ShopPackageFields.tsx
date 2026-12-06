import { Button } from '@ui/shad-cn/components/button.tsx';
import { Switch } from '@ui/shad-cn/components/switch.tsx';
import { Trash2 } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { SHOP_ITEM_LIMITS } from '../const';
import { SHOP_PRICE_MODES, type ShopPriceMode } from '../item.types';
import { type IShopPackageForm, SHOP_PACKAGE_LIMITS } from '../package.types';
import { ShopField } from './ShopField';
import { ShopPriceField } from './ShopPriceField';
import { ShopSelect } from './ShopSelect';

/** Name, price and delivery time of one package. */
export const ShopPackageFields: React.FC<{
  value: IShopPackageForm;
  onChange: (change: Partial<IShopPackageForm>) => void;
  onRemove: () => void;
}> = ({ value, onChange, onRemove }) => {
  const { t } = useTranslation('shop');
  const id = `shop-${value.key}`;
  return (
    <fieldset className="space-y-3 rounded-xl border border-border/50 p-3">
      <div className="flex items-end gap-2">
        <div className="min-w-0 flex-1">
          <ShopField
            id={`${id}-name`}
            label={t('packages.name')}
            value={value.name}
            maxLength={SHOP_PACKAGE_LIMITS.name}
            onChange={name => onChange({ name })}
          />
        </div>
        <Button
          type="button"
          variant="ghost"
          size="icon-xl"
          className="shrink-0 rounded-full"
          aria-label={t('packages.remove', { name: value.name })}
          onClick={onRemove}
        >
          <Trash2 className="size-5" />
        </Button>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <ShopSelect
          id={`${id}-mode`}
          label={t('items.priceMode')}
          value={value.priceMode}
          options={SHOP_PRICE_MODES.map(mode => ({ value: mode, label: t(`items.modes.${mode}`) }))}
          onChange={mode => onChange({ priceMode: mode as ShopPriceMode })}
        />
        {value.priceMode !== 'on_request' && (
          <ShopPriceField
            id={`${id}-price`}
            label={t('items.price')}
            placeholder="0,00"
            value={value.price}
            onChange={price => onChange({ price })}
          />
        )}
      </div>
      <ShopField
        id={`${id}-delivery`}
        label={t('items.duration')}
        value={value.deliveryTime}
        maxLength={SHOP_ITEM_LIMITS.deliveryTime}
        onChange={deliveryTime => onChange({ deliveryTime })}
      />
      <label className="flex min-h-12 cursor-pointer items-center justify-between gap-3">
        <span className="text-body">{t('packages.recommended')}</span>
        <Switch
          checked={value.recommended}
          onCheckedChange={recommended => onChange({ recommended })}
        />
      </label>
    </fieldset>
  );
};
