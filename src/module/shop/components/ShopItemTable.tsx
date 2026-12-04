import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@ui/shad-cn/components/table.tsx';
import { Check, X } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { useItemPrice } from '../hooks/use.item.price';
import type { IShopItemSummary } from '../item.types';
import { ShopThumb } from './ShopThumb';

const COLUMNS = ['name', 'number', 'type', 'price', 'stock', 'active'];

/** Shopware data grid for wide screens; the whole row opens the editor. */
export const ShopItemTable: React.FC<{
  items: IShopItemSummary[];
  onOpen: (item: IShopItemSummary) => void;
}> = ({ items, onOpen }) => {
  const { t } = useTranslation('shop');
  const price = useItemPrice();
  return (
    <Table>
      <TableHeader>
        <TableRow className="border-border/50">
          {COLUMNS.map(column => (
            <TableHead key={column} className="px-4">
              {t(`items.columns.${column}`)}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {items.map(item => (
          <TableRow
            key={item.id}
            className="cursor-pointer border-border/50"
            onClick={() => onOpen(item)}
          >
            <TableCell className="max-w-72 px-4">
              <button type="button" className="flex w-full items-center gap-3 text-left">
                <ShopThumb url={item.cover} className="size-11" />
                <span className="truncate font-bold">{item.title}</span>
              </button>
            </TableCell>
            <TableCell className="px-4 tabular-nums">{item.number}</TableCell>
            <TableCell className="px-4">{t(`items.types.${item.type}`)}</TableCell>
            <TableCell className="px-4 tabular-nums">{price(item)}</TableCell>
            <TableCell className="px-4 tabular-nums">{item.stock ?? '–'}</TableCell>
            <TableCell className="px-4">
              {item.active ? (
                <Check className="size-4" role="img" aria-label={t('items.published')} />
              ) : (
                <X
                  className="size-4 text-muted-foreground"
                  role="img"
                  aria-label={t('items.draft')}
                />
              )}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};
