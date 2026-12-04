import React from 'react';
import { useTranslation } from 'react-i18next';

import { flattenCategories } from '../category.tree';
import type { ItemForm } from '../hooks/use.item.form';
import type { IShopItemMeta } from '../hooks/use.item.meta';
import { ShopCheckRow } from './ShopCheckRow';
import { ShopSelect } from './ShopSelect';

const toggle = (list: string[], id: string, on: boolean) =>
  on ? [...list, id] : list.filter(item => item !== id);

/** Sales channels and categories of the article. */
export const ShopItemAssign: React.FC<{ editor: ItemForm; meta: IShopItemMeta }> = ({
  editor,
  meta,
}) => {
  const { t } = useTranslation('shop');
  const { form, set, errorOf } = editor;
  const chosen = meta.categories.filter(item => form.categoryIds.includes(item.id));
  const main =
    form.mainCategoryId && form.categoryIds.includes(form.mainCategoryId)
      ? form.mainCategoryId
      : form.categoryIds[0];

  return (
    <>
      <section>
        <h3 className="text-title font-extrabold">{t('items.channels')}</h3>
        {meta.channels.map(channel => (
          <ShopCheckRow
            key={channel.id}
            label={channel.name}
            checked={form.channelIds.includes(channel.id)}
            onChange={on => set('channelIds', toggle(form.channelIds, channel.id, on))}
          />
        ))}
        {form.channelIds.length === 0 && (
          <p className="pt-2 text-caption text-muted-foreground">{t('items.noChannel')}</p>
        )}
        {errorOf('channelIds') && (
          <p role="alert" className="pt-2 text-caption text-destructive">
            {errorOf('channelIds')}
          </p>
        )}
      </section>
      <section>
        <h3 className="text-title font-extrabold">{t('items.categories')}</h3>
        {meta.categories.length === 0 && (
          <p className="pt-2 text-caption text-muted-foreground">{t('items.noCategories')}</p>
        )}
        {flattenCategories(meta.categories).map(({ category, depth }) => (
          <ShopCheckRow
            key={category.id}
            label={category.name}
            indent={depth}
            checked={form.categoryIds.includes(category.id)}
            onChange={on => set('categoryIds', toggle(form.categoryIds, category.id, on))}
          />
        ))}
        {errorOf('categoryIds') && (
          <p role="alert" className="pt-2 text-caption text-destructive">
            {errorOf('categoryIds')}
          </p>
        )}
      </section>
      {chosen.length > 1 && main && (
        <ShopSelect
          id="shop-item-main-category"
          label={t('items.mainCategory')}
          value={main}
          options={chosen.map(item => ({ value: item.id, label: item.name }))}
          onChange={value => set('mainCategoryId', value)}
        />
      )}
    </>
  );
};
