import { Button } from '@ui/shad-cn/components/button.tsx';
import { Plus } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { ItemForm } from '../hooks/use.item.form';
import { addFeature, addPackage, changePackage, removePackage } from '../package.form';
import { type IShopPackagesForm, SHOP_PACKAGE_LIMITS } from '../package.types';
import { ShopPackageFeature } from './ShopPackageFeature';
import { ShopPackageFields } from './ShopPackageFields';

/** Card "packages" of a service: up to three, compared over one list of features. */
export const ShopPackagesField: React.FC<{ editor: ItemForm }> = ({ editor }) => {
  const { t } = useTranslation('shop');
  const packages = editor.form.packages;
  const error = editor.errorOf('packages');
  const change = (next: IShopPackagesForm) => editor.set('packages', next);
  const names = ['basic', 'standard', 'premium'];

  return (
    <div className="space-y-4" data-invalid={error ? true : undefined}>
      {packages.list.length === 0 && (
        <p className="text-caption text-muted-foreground">{t('packages.hint')}</p>
      )}
      {error && (
        <p role="alert" className="text-caption text-destructive">
          {error}
        </p>
      )}
      {packages.list.map(item => (
        <ShopPackageFields
          key={item.key}
          value={item}
          onChange={values => change(changePackage(packages, item.key, values))}
          onRemove={() => change(removePackage(packages, item.key))}
        />
      ))}
      {packages.list.length < SHOP_PACKAGE_LIMITS.packages && (
        <Button
          type="button"
          variant="outline"
          size="xl"
          fullWidth
          onClick={() =>
            change(addPackage(packages, t(`packages.names.${names[packages.list.length]}`)))
          }
        >
          <Plus className="size-4" />
          {t('packages.add')}
        </Button>
      )}
      {packages.list.length > 0 && (
        <section className="space-y-3">
          <h3 className="text-body font-bold">{t('packages.features')}</h3>
          <ul className="space-y-3">
            {packages.features.map((_, index) => (
              <ShopPackageFeature key={index} packages={packages} index={index} onChange={change} />
            ))}
          </ul>
          {packages.features.length < SHOP_PACKAGE_LIMITS.features && (
            <Button
              type="button"
              variant="outline"
              size="xl"
              fullWidth
              onClick={() => change(addFeature(packages))}
            >
              <Plus className="size-4" />
              {t('packages.addFeature')}
            </Button>
          )}
        </section>
      )}
    </div>
  );
};
