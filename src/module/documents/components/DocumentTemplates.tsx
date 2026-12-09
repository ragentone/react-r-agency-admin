import { useNavigate } from '@tanstack/react-router';
import { Badge } from '@ui/shad-cn/components/badge.tsx';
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
import { documentTemplatePath } from '../const';
import { DocumentTemplateApi, type IDocumentTemplateItem } from '../template.api';

/** Vorlagen tab: every registered document type; a row opens its template page. */
export const DocumentTemplates: React.FC = () => {
  const navigate = useNavigate();
  const [rows, setRows] = useState<IDocumentTemplateItem[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    DocumentTemplateApi.list().then(result => {
      if (result.ok) setRows(result.data ?? []);
      else setError(result.error ?? 'error.unknown');
    });
  }, []);

  return (
    <div className="flex flex-col gap-4">
      {error && <p className="text-sm text-red-600">{error}</p>}
      <AdminPanel flush>
        <Table>
          <TableHeader>
            <TableRow className="border-border/50">
              <TableHead>Dokumenttyp</TableHead>
              <TableHead>Schlüssel</TableHead>
              <TableHead>Stand</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map(row => (
              <TableRow
                key={row.key}
                className="cursor-pointer border-border/50"
                onClick={() => void navigate({ to: documentTemplatePath(row.key) })}
              >
                <TableCell className="font-bold">{row.label}</TableCell>
                <TableCell className="font-mono text-xs">{row.key}</TableCell>
                <TableCell>
                  <Badge variant={row.customized ? 'default' : 'outline'} className="border-border/50">
                    {row.customized ? 'angepasst' : 'Standard'}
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
