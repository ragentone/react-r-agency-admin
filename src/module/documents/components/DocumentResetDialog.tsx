import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@ui/shad-cn/components/alert-dialog.tsx';
import { buttonVariants } from '@ui/shad-cn/components/button.tsx';
import React from 'react';

/** Asks before the template is replaced by the standard one – the custom JSX is lost. */
export const DocumentResetDialog: React.FC<{
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
}> = ({ open, onOpenChange, onConfirm }) => (
  <AlertDialog open={open} onOpenChange={onOpenChange}>
    <AlertDialogContent className="border-border/50">
      <AlertDialogHeader>
        <AlertDialogTitle>Auf Standard zurücksetzen?</AlertDialogTitle>
        <AlertDialogDescription>
          Die angepasste Vorlage, die Einstellungen und alle ungespeicherten Änderungen gehen verloren. Neue Dokumente nutzen danach
          wieder die Standardvorlage und Standardeinstellungen.
        </AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogCancel className="border-border/50">Abbrechen</AlertDialogCancel>
        <AlertDialogAction className={buttonVariants({ variant: 'destructive' })} onClick={onConfirm}>
          Zurücksetzen
        </AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
);
