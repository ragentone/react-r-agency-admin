import React from 'react';
import { useTranslation } from 'react-i18next';

import { AdminDetailDrawer } from '../detail/AdminDetailDrawer';
import { AdminButton } from '../form/AdminButton';

interface IAdminFilterDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  /** Apply is enabled only when the draft differs from the active filters. */
  dirty?: boolean;
  onApply: () => void;
  onReset: () => void;
  /** The filter fields. */
  children: React.ReactNode;
}

/** Filter panel for a list: fields in the drawer, reset and apply at the bottom. */
export const AdminFilterDrawer: React.FC<IAdminFilterDrawerProps> = ({
  open,
  onOpenChange,
  title,
  description,
  dirty = true,
  onApply,
  onReset,
  children,
}) => {
  const { t } = useTranslation('base');
  return (
    <AdminDetailDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={title}
      description={description}
      loaded
      narrow
      dirty={dirty}
      saveLabel={t('adminKit.filter.apply')}
      onSave={() => {
        onApply();
        onOpenChange(false);
      }}
      secondaryAction={
        <AdminButton variant="outline" onClick={onReset}>
          {t('adminKit.filter.reset')}
        </AdminButton>
      }
    >
      <div className="flex flex-col gap-4 px-4 py-3">{children}</div>
    </AdminDetailDrawer>
  );
};
