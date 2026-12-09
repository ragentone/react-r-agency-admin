import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { AdminNoAccess } from '@module/admin/components/AdminNoAccess';
import { RoutePage } from '@router/components';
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

import { ADMIN_SCROLL } from '../../admin/ui/AdminPage';
import { DOCUMENTS_ADMIN_ROLES } from '../const';
import { DocumentApi, type IDocumentRow } from '../document.api';
import { openPdf } from '../document.pdf';

const STATUSES = ['all', 'final', 'accepted'] as const;

/** `/admin/dokumente`: all finished documents, PDF preview per row. */
export const PageAdminDocuments: React.FC = () => {
  const [status, setStatus] = useState<(typeof STATUSES)[number]>('all');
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
    <RoutePage
      width="100%"
      scrollable={true}
      classes={{ scroll: ADMIN_SCROLL }}
      header={{ fullWidth: true, className: 'bg-white', title: 'Dokumente', description: 'Festgeschriebene Dokumente' }}
    >
      <RoleGate roles={DOCUMENTS_ADMIN_ROLES} fallback={<AdminNoAccess />}>
        <div className="flex flex-col gap-4 p-4">
          <div className="flex flex-wrap gap-2">
            {STATUSES.map(item => (
              <Button
                key={item}
                variant={status === item ? 'default' : 'outline'}
                size="sm"
                onClick={() => setStatus(item)}
              >
                {item === 'all' ? 'Alle' : item === 'final' ? 'Festgeschrieben' : 'Angenommen'}
              </Button>
            ))}
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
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
                    <Badge variant="outline">{row.status}</Badge>
                  </TableCell>
                  <TableCell>{row.finalizedAt ? new Date(row.finalizedAt).toLocaleString('de-DE') : '–'}</TableCell>
                  <TableCell className="text-right">
                    <Button size="sm" variant="outline" disabled={busy === row.id} onClick={() => preview(row.id)}>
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
        </div>
      </RoleGate>
    </RoutePage>
  );
};
