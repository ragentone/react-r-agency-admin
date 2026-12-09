import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@ui/shad-cn/components/alert-dialog.tsx';
import { Button } from '@ui/shad-cn/components/button.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

interface IAdminConfirmProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  /** One sentence: what happens and whether it can be undone. */
  description: string;
  confirmLabel?: string;
  /** Red button: for deleting and other irreversible actions. */
  destructive?: boolean;
  /** May be async; the dialog stays open with a spinner until it is done. */
  onConfirm: () => void | Promise<void>;
}

/** Confirmation before an irreversible action (shadcn `AlertDialog`). */
export const AdminConfirm: React.FC<IAdminConfirmProps> = ({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel,
  destructive,
  onConfirm,
}) => {
  const { t } = useTranslation('base');
  const [busy, setBusy] = useState(false);

  const confirm = async () => {
    setBusy(true);
    try {
      await onConfirm();
      onOpenChange(false);
    } finally {
      setBusy(false);
    }
  };

  return (
    <AlertDialog open={open} onOpenChange={value => !busy && onOpenChange(value)}>
      <AlertDialogContent className="border-border/50">
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={busy}>{t('adminKit.confirm.cancel')}</AlertDialogCancel>
          <Button
            variant={destructive ? 'destructive' : 'default'}
            isLoading={busy}
            onClick={confirm}
          >
            {confirmLabel ?? t('adminKit.confirm.ok')}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};
