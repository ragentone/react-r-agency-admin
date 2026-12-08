import { Badge } from '@ui/shad-cn/components/badge.tsx';
import { Button } from '@ui/shad-cn/components/button.tsx';
import { Skeleton } from '@ui/shad-cn/components/skeleton.tsx';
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
import { useMailTemplates } from '../hooks/use-mail-templates';
import type { IMailTemplateItem } from '../types';
import { type IMailerTarget, MailerTemplateDrawer } from './MailerTemplateDrawer';

/** Vorlagen tab: every system mail in every language, with its state. */
export const MailerTemplates: React.FC = () => {
  const { t } = useTranslation('admin-mailer');
  const { data, loading, reload } = useMailTemplates();
  const [target, setTarget] = useState<IMailerTarget | null>(null);

  if (!data && loading) return <Skeleton className="h-40 w-full" />;
  if (!data) {
    return (
      <div className="flex flex-col items-start gap-3">
        <p className="text-muted-foreground">{t('templates.error')}</p>
        <Button variant="outline" onClick={reload}>
          {t('templates.retry')}
        </Button>
      </div>
    );
  }

  return (
    <>
      <AdminPanel>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{t('templates.columns.key')}</TableHead>
              <TableHead>{t('templates.columns.from')}</TableHead>
              <TableHead>{t('templates.columns.group')}</TableHead>
              <TableHead>{t('templates.columns.locale')}</TableHead>
              <TableHead>{t('templates.columns.state')}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((row: IMailTemplateItem) => (
              <TableRow
                key={`${row.key}|${row.locale}`}
                className="cursor-pointer"
                onClick={() => setTarget({ key: row.key, locale: row.locale })}
              >
                <TableCell className="font-bold">{row.key}</TableCell>
                <TableCell>
                  <Badge variant="outline" className="border-border/50">
                    {t(`templates.from.${row.from}`)}
                  </Badge>
                </TableCell>
                <TableCell>{row.group}</TableCell>
                <TableCell>
                  <Badge variant="outline" className="border-border/50 uppercase">
                    {row.locale}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className="border-border/50">
                    {row.customized
                      ? t('templates.state.custom')
                      : row.stored
                        ? t('templates.state.default')
                        : t('templates.state.code')}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </AdminPanel>
      <MailerTemplateDrawer
        target={target}
        onOpenChange={open => !open && setTarget(null)}
        onChanged={reload}
      />
    </>
  );
};
