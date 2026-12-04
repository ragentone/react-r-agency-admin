import { Checkbox } from '@ui/shad-cn/components/checkbox.tsx';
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
import { formatPublishAt } from '../item.form';
import type { IShopItemSummary } from '../item.types';
import { ShopThumb } from './ShopThumb';

const COLUMNS = ['name', 'number', 'type', 'price', 'stock', 'active'];

/** Shopware data grid for wide screens; the whole row opens the editor, the first cell checks it. */
export const ShopItemTable: React.FC<{
  items: IShopItemSummary[];
  selected: string[];
  onToggle: (id: string, on: boolean) => void;
  onToggleAll: (on: boolean) => void;
  onOpen: (item: IShopItemSummary) => void;
}> = ({ items, selected, onToggle, onToggleAll, onOpen }) => {
  const { t, i18n } = useTranslation('shop');
  const price = useItemPrice();
  const allOn = items.length > 0 && items.every(item => selected.includes(item.id));
  return (
    <Table>
      <TableHeader>
        <TableRow className="border-border/50">
          <TableHead className="w-12 px-4">
            <Checkbox
              aria-label={t('items.bulk.selectAll')}
              checked={allOn}
              onCheckedChange={next => onToggleAll(next === true)}
            />
          </TableHead>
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
            <TableCell className="px-4" onClick={event => event.stopPropagation()}>
              <Checkbox
                aria-label={t('items.bulk.select')}
                checked={selected.includes(item.id)}
                onCheckedChange={next => onToggle(item.id, next === true)}
              />
            </TableCell>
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
              {item.active && (
                <Check className="size-4" role="img" aria-label={t('items.published')} />
              )}
              {!item.active && item.publishAt && (
                <span className="text-caption tabular-nums">
                  {t('items.scheduled', { date: formatPublishAt(item.publishAt, i18n.language) })}
                </span>
              )}
              {!item.active && !item.publishAt && (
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
