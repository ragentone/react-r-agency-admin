import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from '@ui/shad-cn/components/accordion.tsx';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { ItemForm } from '../hooks/use.item.form';
import { ShopItemDelivery } from './ShopItemDelivery';
import { ShopItemSpecs } from './ShopItemSpecs';
import { ShopItemStock } from './ShopItemStock';

/** Details tab as accordion: specs, stock and processing time (products); services show their duration. */
export const ShopItemDetails: React.FC<{ editor: ItemForm }> = ({ editor }) => {
  const { t } = useTranslation('shop');
  const isProduct = editor.form.type === 'product';
  const sections = [
    ...(isProduct ? [{ id: 'specs', title: t('items.cards.specs'), body: <ShopItemSpecs editor={editor} /> }] : []),
    ...(isProduct ? [{ id: 'stock', title: t('items.cards.stock'), body: <ShopItemStock editor={editor} /> }] : []),
    {
      id: 'delivery',
      title: isProduct ? t('items.deliveryTime') : t('items.duration'),
      body: <ShopItemDelivery editor={editor} />,
    },
  ];
  return (
    <Accordion multiple defaultValue={[sections[0].id]}>
      {sections.map(({ id, title, body }) => (
        <AccordionItem key={id} value={id} className="border-border/50">
          <AccordionTrigger>{title}</AccordionTrigger>
          <AccordionPanel>{body}</AccordionPanel>
        </AccordionItem>
      ))}
    </Accordion>
  );
};
