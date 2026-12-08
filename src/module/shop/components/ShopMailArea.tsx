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
import type { IShopMailTarget } from '../mail.types';
import { ShopLoadState } from './ShopLoadState';
import { ShopMailDrawer } from './ShopMailDrawer';

/** All customer mails in all languages as one table. A tap on a row opens the editor drawer. */
export const ShopMailArea: React.FC = () => {
  const { t } = useTranslation('shop');
  const { rows, error, reload } = useShopMails();
  const [target, setTarget] = useState<IShopMailTarget | null>(null);

  if (!rows) return <ShopLoadState error={error} onRetry={reload} />;

  return (
    <>
      <AdminPanel>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Key</TableHead>
              <TableHead>{t('mails.columns.name')}</TableHead>
              <TableHead>{t('mails.columns.language')}</TableHead>
              <TableHead>{t('mails.columns.state')}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map(row => (
              <TableRow
                key={`${row.key}|${row.locale}`}
                className="cursor-pointer"
                onClick={() => setTarget({ key: row.key, locale: row.locale })}
              >
                <TableCell>
                  <Badge variant="outline" className="border-border/50 uppercase">
                    {row.key}
                  </Badge>
                </TableCell>
                <TableCell className="font-bold">{t(`mails.keys.${row.key}`)}</TableCell>
                <TableCell>
                  <Badge variant="outline" className="border-border/50 uppercase">
                    {row.locale}
                  </Badge>
                </TableCell>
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
        target={target}
        onOpenChange={open => {
          if (!open) setTarget(null);
        }}
        onChanged={reload}
      />
    </>
  );
};
