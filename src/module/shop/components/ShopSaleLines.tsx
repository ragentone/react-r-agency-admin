import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@ui/shad-cn/components/table';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { IShopSaleAdminLine } from '../sale.types';

/** Positions of one sale as a table. */
export const ShopSaleLines: React.FC<{ lines: IShopSaleAdminLine[] }> = ({ lines }) => {
  const { t } = useTranslation('shop');

  return (
    <div className="overflow-x-auto rounded-md border border-border/50">
      <Table>
        <TableHeader>
          <TableRow className="border-border/50 hover:bg-transparent">
            <TableHead className="w-20">{t('sales.columns.quantity')}</TableHead>
            <TableHead>{t('sales.columns.article')}</TableHead>
            <TableHead>{t('sales.columns.variant')}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {lines.map((line, index) => (
            <TableRow key={`${line.title}-${index}`} className="border-border/50">
              <TableCell className="tabular-nums">{line.quantity}</TableCell>
              <TableCell className="whitespace-normal font-medium">{line.title}</TableCell>
              <TableCell className="whitespace-normal text-muted-foreground">
                {line.variantLabel || '–'}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};
