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
import { Button } from '@ui/shad-cn/components/button.tsx';
import { Save, Trash2 } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

interface IProps {
  isNew: boolean;
  isSubmitting: boolean;
  onDelete: () => void;
}

/** Save and delete as icon buttons in one row. Delete asks for confirmation first. */
export const FlowActions: React.FC<IProps> = ({ isNew, isSubmitting, onDelete }) => {
  const { t } = useTranslation('flow');
  const [confirmOpen, setConfirmOpen] = useState(false);
  return (
    <div className="flex justify-end gap-2">
      {!isNew && (
        <>
          <Button
            type="button"
            variant="outline"
            size="icon-md"
            className="border-border/50"
            aria-label={t('form.delete')}
            title={t('form.delete')}
            onClick={() => setConfirmOpen(true)}
          >
            <Trash2 />
          </Button>
          <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>{t('form.deleteConfirm')}</AlertDialogTitle>
                <AlertDialogDescription>{t('form.deleteText')}</AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>{t('form.cancel')}</AlertDialogCancel>
                <AlertDialogAction onClick={onDelete}>{t('form.delete')}</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </>
      )}
      <Button
        type="submit"
        size="icon-md"
        className="border-border/50"
        aria-label={t('form.save')}
        title={t('form.save')}
        disabled={isSubmitting}
      >
        <Save />
      </Button>
    </div>
  );
};
