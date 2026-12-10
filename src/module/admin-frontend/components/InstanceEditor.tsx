import { AdminButton, AdminConfirm, AdminInput, AdminSection, AdminSwitch } from '@ui/admin-kit';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { AdminBrandApi, type IAdminBrand } from '../api';
import { BRAND_NAME_MAX } from '../const';
import { BrandLogoField } from './BrandLogoField';
import { BrandTextField } from './BrandTextField';

/** One instance: name, active, logo, title and subtitle. The logo is uploaded together with the save. */
export const InstanceEditor: React.FC<{
  instance: IAdminBrand;
  onRemoved: () => void;
}> = ({ instance, onRemoved }) => {
  const { t } = useTranslation('admin-frontend');
  const [brand, setBrand] = useState<IAdminBrand>(instance);
  const [logo, setLogo] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const [confirm, setConfirm] = useState(false);

  const failure = (code: string) => t(`errors.${code}`, { defaultValue: t('errors.unknown') });

  const save = async () => {
    setBusy(true);
    let error: string | null = null;
    let next = brand;
    if (logo) {
      const uploaded = await AdminBrandApi.uploadLogo(brand.key, logo);
      if (uploaded.ok) next = { ...brand, logoUrl: uploaded.brand.logoUrl };
      else error = uploaded.error;
    }
    if (!error) {
      const saved = await AdminBrandApi.save(brand.key, {
        name: brand.name,
        active: brand.active,
        title: brand.title,
        subtitle: brand.subtitle,
      });
      if (saved.ok) {
        next = saved.brand;
        setLogo(null);
      } else {
        error = saved.error;
      }
    }
    setBrand(next);
    setBusy(false);
    if (error) return toast.error(failure(error));
    toast.success(t('saved'));
  };

  const remove = async () => {
    const result = await AdminBrandApi.remove(brand.key);
    if (result.ok) onRemoved();
    else toast.error(failure(result.error));
  };

  return (
    <div className="flex flex-col gap-8">
      <AdminSection title={t('instance.section')}>
        <AdminInput
          id="instance-name"
          label={t('instance.name')}
          value={brand.name}
          maxLength={BRAND_NAME_MAX}
          onChange={event => setBrand({ ...brand, name: event.target.value })}
        />
        <AdminSwitch
          checked={brand.active}
          label={t('instance.active')}
          description={t('instance.activeHint')}
          onChange={active => setBrand({ ...brand, active })}
        />
      </AdminSection>
      <BrandLogoField
        logoUrl={brand.logoUrl}
        pending={logo}
        busy={busy}
        onPick={setLogo}
        onError={text => toast.error(text)}
      />
      <BrandTextField
        title={brand.title}
        subtitle={brand.subtitle}
        onTitle={value => setBrand({ ...brand, title: value })}
        onSubtitle={value => setBrand({ ...brand, subtitle: value })}
      />
      <div className="flex justify-between gap-2">
        <AdminButton variant="outline" disabled={busy} onClick={() => setConfirm(true)}>
          {t('instance.remove')}
        </AdminButton>
        <AdminButton loading={busy} onClick={save}>
          {t('save')}
        </AdminButton>
      </div>
      <AdminConfirm
        open={confirm}
        onOpenChange={setConfirm}
        title={t('instance.removeTitle', { key: brand.key })}
        description={t('instance.removeText')}
        confirmLabel={t('instance.remove')}
        destructive
        onConfirm={remove}
      />
    </div>
  );
};
