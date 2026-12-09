import { AppDrawer } from '@ui/patterns/drawer';
import React from 'react';

/** PDF preview of a template in a wide drawer; the PDF fills the body. */
export const DocumentPreviewDrawer: React.FC<{
  open: boolean;
  onOpenChange: (open: boolean) => void;
  src: string | null;
}> = ({ open, onOpenChange, src }) => (
  <AppDrawer open={open} onOpenChange={onOpenChange} title="PDF-Vorschau" wide hideFooter bodyClassName="p-0">
    {src && <iframe title="PDF-Vorschau" src={src} className="h-[calc(100dvh-8rem)] w-full border-0" />}
  </AppDrawer>
);
