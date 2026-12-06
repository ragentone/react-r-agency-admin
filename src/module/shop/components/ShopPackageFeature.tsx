import { Button } from '@ui/shad-cn/components/button.tsx';
import { Checkbox } from '@ui/shad-cn/components/checkbox.tsx';
import { Input } from '@ui/shad-cn/components/input.tsx';
import { X } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { changePackage, removeFeature, renameFeature } from '../package.form';
import { type IShopPackagesForm, SHOP_PACKAGE_LIMITS } from '../package.types';

const INPUT = 'h-12 rounded-xl border-border/50 text-base';

/** One line of the comparison: its label and what each package offers there. */
export const ShopPackageFeature: React.FC<{
  packages: IShopPackagesForm;
  index: number;
  onChange: (next: IShopPackagesForm) => void;
}> = ({ packages, index, onChange }) => {
  const { t } = useTranslation('shop');
  const label = packages.features[index] ?? '';

  return (
    <li className="space-y-2 border-b border-border/50 pb-3">
      <div className="flex items-center gap-2">
        <Input
          size="xl"
          value={label}
          maxLength={SHOP_PACKAGE_LIMITS.feature}
          placeholder={t('packages.featurePlaceholder')}
          aria-label={t('packages.feature', { number: index + 1 })}
          onChange={event => onChange(renameFeature(packages, index, event.target.value))}
          className={INPUT}
        />
        <Button
          type="button"
          variant="ghost"
          size="icon-xl"
          className="shrink-0 rounded-full"
          aria-label={t('packages.removeFeature', { number: index + 1 })}
          onClick={() => onChange(removeFeature(packages, index))}
        >
          <X className="size-5" />
        </Button>
      </div>
      {packages.list.map(item => {
        const value = item.values[index] ?? null;
        const set = (next: string | null) =>
          onChange(
            changePackage(packages, item.key, {
              values: item.values.map((old, i) => (i === index ? next : old)),
            })
          );
        return (
          <div key={item.key} className="flex items-center gap-3">
            <label className="flex min-h-12 w-32 shrink-0 cursor-pointer items-center gap-2">
              <Checkbox
                checked={value !== null}
                onCheckedChange={on => set(on === true ? '' : null)}
                className="size-5"
              />
              <span className="truncate text-body">{item.name}</span>
            </label>
            {value !== null && (
              <Input
                size="xl"
                value={value}
                maxLength={SHOP_PACKAGE_LIMITS.value}
                placeholder={t('packages.valuePlaceholder')}
                aria-label={t('packages.value', { name: item.name, feature: label })}
                onChange={event => set(event.target.value)}
                className={INPUT}
              />
            )}
          </div>
        );
      })}
    </li>
  );
};
