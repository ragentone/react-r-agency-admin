import { useNavigate } from '@tanstack/react-router';
import { AdminPanel } from '@ui/admin-kit';
import { Badge } from '@ui/shad-cn/components/badge.tsx';
import { Button } from '@ui/shad-cn/components/button.tsx';
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@ui/shad-cn/components/empty.tsx';
import { Skeleton } from '@ui/shad-cn/components/skeleton.tsx';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@ui/shad-cn/components/table.tsx';
import { FileText, RotateCw, TriangleAlert } from 'lucide-react';
import React from 'react';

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
      <Empty className="px-8 py-14">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <TriangleAlert />
          </EmptyMedia>
          <EmptyTitle>Vorlagen konnten nicht geladen werden</EmptyTitle>
          <EmptyDescription>Prüfe die Verbindung und versuche es noch einmal.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button variant="outline" className="rounded-xl border-border/50 font-bold" onClick={reload}>
            <RotateCw className="size-4" aria-hidden />
            Erneut versuchen
          </Button>
        </EmptyContent>
      </Empty>
    );
  }
  if (data.length === 0) {
    return (
      <Empty className="px-8 py-14">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <FileText />
          </EmptyMedia>
          <EmptyTitle>Noch keine Dokumenttypen</EmptyTitle>
          <EmptyDescription>
            Sobald ein Modul einen Dokumenttyp anmeldet, erscheint hier seine Vorlage.
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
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
