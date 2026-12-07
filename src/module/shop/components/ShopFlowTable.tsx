import { useNavigate } from '@tanstack/react-router';
import { Badge } from '@ui/shad-cn/components/badge.tsx';
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from '@ui/shad-cn/components/empty.tsx';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@ui/shad-cn/components/table.tsx';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { AdminPanel } from '../../admin/ui/AdminPanel';
import { adminShopFlowPath } from '../const';
import { flowEventKey,type IShopFlowRow } from '../flow.types';
import { ShopLoadState } from './ShopLoadState';

/** Flows as a table. A tap on a row opens the editor. */
export const ShopFlowTable: React.FC<{
  rows: IShopFlowRow[] | null;
  error: string | null;
  reload: () => void;
}> = ({ rows, error, reload }) => {
  const { t } = useTranslation('shop');
  const navigate = useNavigate();

  if (!rows) return <ShopLoadState error={error} onRetry={reload} />;
  if (!rows.length) {
    return (
      <Empty>
        <EmptyHeader>
          <EmptyTitle>{t('flows.empty.title')}</EmptyTitle>
          <EmptyDescription>{t('flows.empty.text')}</EmptyDescription>
        </EmptyHeader>
      </Empty>
    );
  }

  return (
    <AdminPanel>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>{t('flows.columns.name')}</TableHead>
            <TableHead>{t('flows.columns.event')}</TableHead>
            <TableHead className="text-right">{t('flows.columns.steps')}</TableHead>
            <TableHead>{t('flows.columns.active')}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map(row => (
            <TableRow
              key={row.id}
              className="cursor-pointer"
              onClick={() => void navigate({ to: adminShopFlowPath(row.id) })}
            >
              <TableCell className="font-bold">{row.name}</TableCell>
              <TableCell>{t(`flows.events.${flowEventKey(row.event)}`)}</TableCell>
              <TableCell className="text-right tabular-nums">{row.stepCount}</TableCell>
              <TableCell>
                {row.active ? (
                  <Badge variant="outline" className="border-border/50">
                    {t('flows.on')}
                  </Badge>
                ) : (
                  <span className="text-muted-foreground">{t('flows.off')}</span>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </AdminPanel>
  );
};
