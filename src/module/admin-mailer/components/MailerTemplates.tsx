import { useNavigate } from '@tanstack/react-router';
import { AdminPanel } from '@ui/admin-kit';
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
import React from 'react';
import { useTranslation } from 'react-i18next';

import { ADMIN_MAILER_SCROLL_KEY, adminMailerTemplatePath } from '../const';
import { useMailTemplates } from '../hooks/use-mail-templates';
import { useScrollRestore } from '../hooks/use-scroll-restore';
import type { IMailTemplateItem } from '../types';

/** Vorlagen tab: every system mail with its origin and state; a row opens the mail's page. */
export const MailerTemplates: React.FC = () => {
  const { t } = useTranslation('admin-mailer');
  const navigate = useNavigate();
  const { data, loading, reload } = useMailTemplates();
  const scrollRef = React.useRef<HTMLDivElement>(null);
  useScrollRestore(scrollRef, ADMIN_MAILER_SCROLL_KEY, !!data);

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
    <div ref={scrollRef}>
      <AdminPanel>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{t('templates.columns.key')}</TableHead>
              <TableHead>{t('templates.columns.from')}</TableHead>
              <TableHead>{t('templates.columns.group')}</TableHead>
              <TableHead>{t('templates.columns.state')}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((row: IMailTemplateItem) => (
              <TableRow
                key={row.key}
                className="cursor-pointer"
                onClick={() => void navigate({ to: adminMailerTemplatePath(row.key) })}
              >
                <TableCell className="font-bold">{row.key}</TableCell>
                <TableCell>
                  <Badge variant="outline" className="border-border/50">
                    {t(`templates.from.${row.from}`)}
                  </Badge>
                </TableCell>
                <TableCell>{row.group}</TableCell>
                <TableCell>
                  <Badge variant="outline" className="border-border/50">
                    {row.customized ? t('templates.state.custom') : t('templates.state.default')}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </AdminPanel>
    </div>
  );
};
