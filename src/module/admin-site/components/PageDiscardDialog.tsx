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
import React from 'react';
import { useTranslation } from 'react-i18next';

interface IPageDiscardDialogProps {
  open: boolean;
  mode: 'create' | 'edit';
  saving: boolean;
  /** Save is only offered while the form is valid. */
  canSave: boolean;
  onSave: () => void;
  onDiscard: () => void;
  onKeep: () => void;
}

/** Unsaved changes: save, discard or keep editing. */
export const PageDiscardDialog: React.FC<IPageDiscardDialogProps> = ({
  open,
  mode,
  saving,
  canSave,
  onSave,
  onDiscard,
  onKeep,
}) => {
  const { t } = useTranslation('admin-site');
  return (
    <AlertDialog open={open} onOpenChange={next => !saving && !next && onKeep()}>
      <AlertDialogContent className="w-[calc(100%-2rem)] max-w-[340px] gap-6 rounded-2xl p-8">
        <AlertDialogHeader className="space-y-2 text-left">
          <AlertDialogTitle className="text-title font-bold">
            {t('pages.discard.title')}
          </AlertDialogTitle>
          <AlertDialogDescription className="text-body leading-5">
            {t('pages.discard.description')}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="flex-col gap-3 sm:flex-col sm:space-x-0">
          {canSave && (
            <Button
              type="button"
              disabled={saving}
              isLoading={saving}
              onClick={onSave}
              size="lg"
              fullWidth
            >
              {mode === 'edit' ? t('pages.discard.save') : t('pages.discard.create')}
            </Button>
          )}
          <Button
            type="button"
            disabled={saving}
            onClick={onDiscard}
            variant="destructive-outline"
            size="lg"
            fullWidth
          >
            {t('pages.discard.confirm')}
          </Button>
          <AlertDialogCancel disabled={saving} className="mt-0 h-11 w-full text-body sm:mt-0">
            {t('pages.discard.keep')}
          </AlertDialogCancel>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};
