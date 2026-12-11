import { AdminButton, AdminConfirm, AdminPage } from '@ui/admin-kit';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import type { IAdminBrand } from '../api';
import { InstanceEditor } from './InstanceEditor';
import { useInstanceEditor } from './use-instance-editor';

/** Detail page of a loaded instance: fixed header, scrolling form, fixed save bar (active only with changes). */
export const InstanceDetail: React.FC<{ instance: IAdminBrand; onBack: () => void }> = ({
  instance,
  onBack,
}) => {
  const { t } = useTranslation('admin-frontend');
  const editor = useInstanceEditor(instance, onBack);
  const [leaving, setLeaving] = useState(false);
  const back = () => (editor.dirty ? setLeaving(true) : onBack());

  return (
    <AdminPage
      title={editor.saved.name || instance.key}
      description={instance.key}
      width="narrow"
      onBack={back}
      backLabel={t('instance.back')}
      footerAlign="right"
      footer={
        <AdminButton
          className="max-sm:w-full"
          loading={editor.busy}
          disabled={!editor.dirty}
          onClick={editor.save}
        >
          {t('save')}
        </AdminButton>
      }
    >
      <InstanceEditor editor={editor} />
      <AdminConfirm
        open={leaving}
        onOpenChange={setLeaving}
        title={t('unsaved.title')}
        description={t('unsaved.text')}
        confirmLabel={t('unsaved.discard')}
        destructive
        onConfirm={() => onBack()}
      />
    </AdminPage>
  );
};
