import React from 'react';

import type { IDocumentTemplateDetail } from '../template.api';
import { DocumentTemplatePlaceholders } from './DocumentTemplatePlaceholders';

/** General tab: facts about the document type and its placeholders. */
export const DocumentTemplateInfo: React.FC<{ detail: IDocumentTemplateDetail }> = ({ detail }) => (
  <>
    <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-3">
      <dt className="text-muted-foreground">Schlüssel</dt>
      <dd className="font-bold">{detail.key}</dd>
      <dt className="text-muted-foreground">Dokumenttyp</dt>
      <dd>{detail.label}</dd>
      <dt className="text-muted-foreground">Stand</dt>
      <dd>{detail.customized ? 'Angepasst' : 'Standard'}</dd>
    </dl>
    <p className="mt-6 text-muted-foreground">
      Dokumente werden nicht gespeichert, nur aus dieser Vorlage gerendert. Änderungen gelten für neue Dokumente.
    </p>
    {detail.placeholders.length > 0 && (
      <DocumentTemplatePlaceholders items={detail.placeholders} required={detail.required ?? []} />
    )}
  </>
);
