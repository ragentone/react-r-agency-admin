import React from 'react';
import { useTranslation } from 'react-i18next';

import { AdminPanel } from '../../admin/ui/AdminPanel';
import type { ItemForm } from '../hooks/use.item.form';
import type { IShopItemMeta } from '../hooks/use.item.meta';
import { SHOP_ITEM_IMAGE_MAX } from '../image.types';
import type { ShopItemTab } from '../item.types';
import { ShopImageField } from './ShopImageField';
import { ShopItemAssign } from './ShopItemAssign';
import { ShopItemDelivery } from './ShopItemDelivery';
import { ShopItemFields } from './ShopItemFields';
import { ShopItemLegal } from './ShopItemLegal';
import { ShopItemFiles } from './ShopItemFiles';
import { ShopItemGeneral } from './ShopItemGeneral';
import { ShopItemPrice } from './ShopItemPrice';
import { ShopItemSpecs } from './ShopItemSpecs';
import { ShopItemStock } from './ShopItemStock';
import { ShopItemVariants } from './ShopItemVariants';
import { ShopPackagesField } from './ShopPackagesField';

type CardId =
  | 'basic'
  | 'price'
  | 'packages'
  | 'media'
  | 'files'
  | 'variants'
  | 'specs'
  | 'stock'
  | 'delivery'
  | 'legal'
  | 'fields'
  | 'assign';

/** Which cards each tab shows. Services have no specs or variants card of their own. */
const LAYOUT: Record<ShopItemTab, CardId[]> = {
  general: ['basic', 'price'],
  media: ['media', 'files'],
  variants: ['variants'],
  specs: ['specs', 'stock', 'delivery', 'legal'],
  fields: ['fields'],
  assign: ['assign'],
  seo: [],
};

/** Cards of one editor tab, in Shopware's order. */
export const ShopItemCards: React.FC<{
  tab: ShopItemTab;
  editor: ItemForm;
  meta: IShopItemMeta;
  itemId: string | null;
}> = ({ tab, editor, meta, itemId }) => {
  const { t } = useTranslation('shop');
  const isService = editor.form.type === 'service';
  const isProduct = editor.form.type === 'product';

  const bodies: Record<CardId, React.ReactNode> = {
    basic: <ShopItemGeneral editor={editor} />,
    price: <ShopItemPrice editor={editor} meta={meta} />,
    packages: <ShopPackagesField editor={editor} />,
    media: (
      <ShopImageField
        images={editor.form.images}
        max={SHOP_ITEM_IMAGE_MAX}
        upload={editor.upload}
        library={true}
        onChange={images => editor.set('images', images)}
      />
    ),
    files: <ShopItemFiles editor={editor} />,
    variants: itemId ? (
      <ShopItemVariants itemId={itemId} />
    ) : (
      <p className="text-caption text-muted-foreground">{t('variants.saveFirst')}</p>
    ),
    specs: <ShopItemSpecs editor={editor} />,
    stock: <ShopItemStock editor={editor} />,
    delivery: <ShopItemDelivery editor={editor} />,
    legal: <ShopItemLegal editor={editor} />,
    fields: <ShopItemFields editor={editor} meta={meta} />,
    assign: <ShopItemAssign editor={editor} meta={meta} />,
  };

  // Specs and stock cards are for products only; delivery stays for all types.
  const ids: CardId[] =
    tab === 'general' && isService
      ? [...LAYOUT.general, 'packages']
      : LAYOUT[tab].filter(id => !['specs', 'stock', 'legal'].includes(id) || isProduct);

  return (
    <>
      {ids.map(id => (
        // Visible overflow: the editor toolbar stays sticky inside the card.
        <AdminPanel key={id} title={t(`items.cards.${id}`)} className="overflow-visible">
          <div className="space-y-4">{bodies[id]}</div>
        </AdminPanel>
      ))}
    </>
  );
};
