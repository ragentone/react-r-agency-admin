import { Badge } from '@ui/shad-cn/components/badge.tsx';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@ui/shad-cn/components/table.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { AdminPanel } from '../../admin/ui/AdminPanel';
import { useShopMails } from '../hooks/use.shop.mails';
import { ShopLoadState } from './ShopLoadState';
import { ShopMailDrawer } from './ShopMailDrawer';

/** Customer mails as a table. A tap on a row opens the editor drawer. */
export const ShopMailArea: React.FC = () => {
  const { t } = useTranslation('shop');
  const { rows, error, reload } = useShopMails();
  const [openKey, setOpenKey] = useState<string | null>(null);

  if (!rows) return <ShopLoadState error={error} onRetry={reload} />;

  return (
    <>
      <AdminPanel>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{t('mails.columns.name')}</TableHead>
              <TableHead>{t('mails.columns.state')}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map(row => (
              <TableRow
                key={row.key}
                className="cursor-pointer"
                onClick={() => setOpenKey(row.key)}
              >
                <TableCell className="font-bold">{t(`mails.keys.${row.key}`)}</TableCell>
                <TableCell>
                  <Badge variant="outline" className="border-border/50">
                    {row.customized ? t('mails.state.custom') : t('mails.state.default')}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </AdminPanel>
      <ShopMailDrawer
        mailKey={openKey}
        onOpenChange={open => {
          if (!open) setOpenKey(null);
        }}
        onChanged={reload}
      />
    </>
  );
};
