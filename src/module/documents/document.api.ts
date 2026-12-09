import { parse } from 'graphql';

import { run } from '../shop/api.run';

/** One row of `adminDocumentList`. Amounts and items are not part of the list. */
export interface IDocumentRow {
  id: string;
  number: string | null;
  typeKey: string;
  status: string;
  title: string;
  customerId: string | null;
  finalizedAt: string | null;
  acceptedAt: string | null;
}

const RESULT = 'success error';

const ListQuery = parse(`
  query AdminDocumentList($status: String) {
    adminDocumentList(status: $status) { ${RESULT} documents }
  }
`);
const PdfQuery = parse(`
  query AdminDocumentPdf($documentId: ID!) {
    adminDocumentPdf(documentId: $documentId) { ${RESULT} pdfBase64 changed }
  }
`);

export const DocumentApi = {
  /** Finished documents of all types, newest first. `status` null = all. */
  list: (status: string | null) =>
    run(ListQuery, 'adminDocumentList', raw => (raw.documents as IDocumentRow[]) ?? [], { status }),
  /** PDF rendered from the stored rows, base64. */
  pdf: (documentId: string) =>
    run(PdfQuery, 'adminDocumentPdf', raw => raw.pdfBase64 as string, { documentId }),
};
