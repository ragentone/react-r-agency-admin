import { AdminButton, AdminInput } from '@ui/admin-kit';
import { AppDialog } from '@ui/components/AppDialog.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { AdminBrandApi, type IAdminBrand } from '../api';
import { BRAND_NAME_MAX } from '../const';

/** New instance for a domain (the domain is the key and cannot be changed later). */
export const InstanceCreateDialog: React.FC<{
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreated: (instance: IAdminBrand, all: IAdminBrand[]) => void;
}> = ({ open, onOpenChange, onCreated }) => {
  const { t } = useTranslation('admin-frontend');
  const [key, setKey] = useState('');
  const [name, setName] = useState('');
  const [busy, setBusy] = useState(false);
  const valid = /^[a-z0-9-]+(\.[a-z0-9-]+)+$/i.test(key.trim());

  const create = async () => {
    setBusy(true);
    const result = await AdminBrandApi.create(key.trim(), name.trim());
    setBusy(false);
    if (!result.ok) {
      return toast.error(t(`errors.${result.error}`, { defaultValue: t('errors.unknown') }));
    }
    setKey('');
    setName('');
    onOpenChange(false);
    onCreated(result.brand, result.instances);
  };

  return (
    <AppDialog
      open={open}
      onOpenChange={onOpenChange}
      title={t('instance.createTitle')}
      footer={
        <AdminButton loading={busy} disabled={!valid} onClick={create}>
          {t('instance.create')}
        </AdminButton>
      }
    >
      <div className="flex flex-col gap-4 p-4">
        <AdminInput
          id="instance-key"
          label={t('instance.domain')}
          description={key && !valid ? t('errors.instance_invalid') : t('instance.domainHint')}
          placeholder="kunde.example.com"
          value={key}
          maxLength={190}
          onChange={event => setKey(event.target.value)}
        />
        <AdminInput
          id="instance-create-name"
          label={t('instance.name')}
          value={name}
          maxLength={BRAND_NAME_MAX}
          onChange={event => setName(event.target.value)}
        />
      </div>
    </AppDialog>
  );
};
