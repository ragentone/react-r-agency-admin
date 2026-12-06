import { Switch } from '@ui/shad-cn/components/switch.tsx';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { flattenCategories } from '../category.tree';
import type { IShopCategory } from '../category.types';
import type { ShopAudience } from '../channel.types';
import { SHOP_CHANNEL_LIMITS } from '../const';
import type { ChannelForm } from '../hooks/use.channel.form';
import { ShopCategorySelect } from './ShopCategorySelect';
import { ShopField } from './ShopField';
import { ShopSelect } from './ShopSelect';

export const ShopChannelFields: React.FC<{
  form: Pick<ChannelForm, 'values' | 'set' | 'errorOf'>;
  categories: IShopCategory[];
  isDefault: boolean;
}> = ({ form, categories, isDefault }) => {
  const { t } = useTranslation('shop');
  const { values, set } = form;
  return (
    <div className="space-y-4 p-4">
      <ShopField
        id="shop-channel-name"
        label={t('channels.name')}
        value={values.name}
        maxLength={SHOP_CHANNEL_LIMITS.name}
        error={form.errorOf('name')}
        onChange={value => set('name', value)}
      />
      <ShopField
        id="shop-channel-slug"
        label={t('channels.slug')}
        hint={t('channels.slugHint')}
        value={values.slug}
        maxLength={SHOP_CHANNEL_LIMITS.slug}
        autoCapitalize="none"
        autoCorrect="off"
        error={form.errorOf('slug')}
        onChange={value => set('slug', value.toLowerCase().replace(/\s+/g, '-'))}
      />
      <ShopCategorySelect
        id="shop-channel-category"
        label={t('channels.rootCategory')}
        noneLabel={t('channels.allCategories')}
        hint={t('channels.rootCategoryHint')}
        options={flattenCategories(categories)}
        value={values.rootCategoryId}
        error={form.errorOf('rootCategoryId')}
        onChange={value => set('rootCategoryId', value)}
      />
      <ShopSelect
        id="shop-channel-audience"
        label={t('channels.audience')}
        value={values.audience}
        options={[
          { value: 'b2c', label: t('channels.audienceB2c') },
          { value: 'b2b', label: t('channels.audienceB2b') },
        ]}
        error={form.errorOf('audience')}
        onChange={value => set('audience', value as ShopAudience)}
      />
      <label className="flex min-h-14 cursor-pointer items-center justify-between gap-4">
        <span>
          <span className="block text-body font-bold">{t('channels.active')}</span>
          {isDefault && (
            <span className="block text-caption text-muted-foreground">
              {t('channels.defaultHint')}
            </span>
          )}
        </span>
        <Switch
          checked={values.active}
          disabled={isDefault}
          onCheckedChange={value => set('active', value)}
        />
      </label>
    </div>
  );
};
