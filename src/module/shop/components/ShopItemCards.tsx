import React from 'react';
import { useTranslation } from 'react-i18next';

import { AdminPanel } from '../../admin/ui/AdminPanel';
import type { ItemForm } from '../hooks/use.item.form';
import type { IShopItemMeta } from '../hooks/use.item.meta';
import { SHOP_ITEM_IMAGE_MAX } from '../image.types';
import { ShopImageField } from './ShopImageField';
import { ShopItemAssign } from './ShopItemAssign';
import { ShopItemDelivery } from './ShopItemDelivery';
import { ShopItemFields } from './ShopItemFields';
import { ShopItemGeneral } from './ShopItemGeneral';
import { ShopItemPrice } from './ShopItemPrice';
import { ShopPackagesField } from './ShopPackagesField';

/** Cards of the "general" tab, in Shopware's order. */
export const ShopItemCards: React.FC<{ editor: ItemForm; meta: IShopItemMeta }> = ({
  editor,
  meta,
}) => {
  const { t } = useTranslation('shop');
  const cards = [
    { id: 'basic', body: <ShopItemGeneral editor={editor} /> },
    { id: 'price', body: <ShopItemPrice editor={editor} meta={meta} /> },
    ...(editor.form.type === 'service'
      ? [{ id: 'packages', body: <ShopPackagesField editor={editor} /> }]
      : []),
    { id: 'fields', body: <ShopItemFields editor={editor} meta={meta} /> },
    { id: 'delivery', body: <ShopItemDelivery editor={editor} /> },
    {
      id: 'media',
      body: (
        <ShopImageField
          images={editor.form.images}
          max={SHOP_ITEM_IMAGE_MAX}
          upload={editor.upload}
          onChange={images => editor.set('images', images)}
        />
      ),
    },
    { id: 'assign', body: <ShopItemAssign editor={editor} meta={meta} /> },
  ];
  return (
    <>
      {cards.map(card => (
        // Visible overflow: the editor toolbar stays sticky inside the card.
        <AdminPanel key={card.id} title={t(`items.cards.${card.id}`)} className="overflow-visible">
          <div className="space-y-4">{card.body}</div>
        </AdminPanel>
      ))}
    </>
  );
};
