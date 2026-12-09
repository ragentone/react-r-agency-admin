import { Badge } from '@ui/shad-cn/components/badge.tsx';
import { Button } from '@ui/shad-cn/components/button.tsx';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@ui/shad-cn/components/table.tsx';
import React, { useEffect, useState } from 'react';

import { AdminPanel } from '../../admin/ui/AdminPanel';
import { DocumentApi, type IDocumentRow } from '../document.api';
import { openPdf } from '../document.pdf';

const STATUSES = ['all', 'final', 'accepted'] as const;
type StatusFilter = (typeof STATUSES)[number];
const STATUS_LABEL: Record<StatusFilter, string> = {
  all: 'Alle',
  final: 'Festgeschrieben',
  accepted: 'Angenommen',
};

/** Dokumente tab: finished documents as a list, filter above, PDF per row. */
export const DocumentsList: React.FC = () => {
  const [status, setStatus] = useState<StatusFilter>('all');
  const [rows, setRows] = useState<IDocumentRow[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);

  useEffect(() => {
    DocumentApi.list(status === 'all' ? null : status).then(result => {
      if (result.ok) {
        setRows(result.data ?? []);
        setError(null);
      } else setError(result.error ?? 'error.unknown');
    });
  }, [status]);

  const preview = async (id: string) => {
    setBusy(id);
    const result = await DocumentApi.pdf(id);
    setBusy(null);
    if (result.ok && result.data) openPdf(result.data);
    else setError(result.error ?? 'error.unknown');
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-2">
        {STATUSES.map(item => (
          <Button
            key={item}
            size="sm"
            variant={status === item ? 'default' : 'outline'}
            onClick={() => setStatus(item)}
          >
            {STATUS_LABEL[item]}
          </Button>
        ))}
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <AdminPanel flush>
        <Table>
          <TableHeader>
            <TableRow className="border-border/50">
              <TableHead>Nummer</TableHead>
              <TableHead>Typ</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Festgeschrieben</TableHead>
              <TableHead className="text-right">PDF</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map(row => (
              <TableRow key={row.id} className="border-border/50">
                <TableCell className="font-medium">{row.number ?? '–'}</TableCell>
                <TableCell>{row.typeKey}</TableCell>
                <TableCell>
                  <Badge variant="outline" className="border-border/50">
                    {row.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  {row.finalizedAt ? new Date(row.finalizedAt).toLocaleString('de-DE') : '–'}
                </TableCell>
                <TableCell className="text-right">
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={busy === row.id}
                    onClick={() => preview(row.id)}
                  >
                    Öffnen
                  </Button>
                </TableCell>
              </TableRow>
            ))}
            {rows.length === 0 && (
              <TableRow className="border-border/50">
                <TableCell colSpan={5} className="text-center text-muted-foreground">
                  Keine Dokumente
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </AdminPanel>
    </div>
  );
};
