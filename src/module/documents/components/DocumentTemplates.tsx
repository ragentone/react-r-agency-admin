import { useNavigate } from '@tanstack/react-router';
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

import { AdminPanel } from '../../admin/ui/AdminPanel';
import { useScrollRestore } from '../../admin-mailer/hooks/use-scroll-restore';
import { ADMIN_DOCUMENTS_SCROLL_KEY, documentTemplatePath } from '../const';
import { useDocumentTemplates } from '../hooks/use-document-templates';

/** Vorlagen: every registered document type with its state; a row opens its template page. */
export const DocumentTemplates: React.FC = () => {
  const navigate = useNavigate();
  const { data, loading, reload } = useDocumentTemplates();
  const scrollRef = React.useRef<HTMLDivElement>(null);
  useScrollRestore(scrollRef, ADMIN_DOCUMENTS_SCROLL_KEY, !!data);

  if (!data && loading) return <Skeleton className="h-40 w-full" />;
  if (!data) {
    return (
      <div className="flex flex-col items-start gap-3">
        <p className="text-muted-foreground">Vorlagen konnten nicht geladen werden.</p>
        <Button variant="outline" onClick={reload}>
          Erneut versuchen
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
              <TableHead>Schlüssel</TableHead>
              <TableHead>Dokumenttyp</TableHead>
              <TableHead>Stand</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map(row => (
              <TableRow
                key={row.key}
                className="cursor-pointer"
                onClick={() => void navigate({ to: documentTemplatePath(row.key) })}
              >
                <TableCell className="font-bold">{row.key}</TableCell>
                <TableCell>{row.label}</TableCell>
                <TableCell>
                  <Badge variant="outline" className="border-border/50">
                    {row.customized ? 'Angepasst' : 'Standard'}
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
