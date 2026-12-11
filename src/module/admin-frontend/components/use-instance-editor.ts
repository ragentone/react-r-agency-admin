import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { AdminBrandApi, type IAdminBrand } from '../api';

const EDITABLE = [
  'name',
  'active',
  'title',
  'subtitle',
  'maintenance',
  'maintenanceText',
  'maintenanceUntil',
] as const;

/** Draft of one instance: edits, pending logo, save (logo first, then fields) and remove. */
export const useInstanceEditor = (instance: IAdminBrand, onRemoved: () => void) => {
  const { t } = useTranslation('admin-frontend');
  const [saved, setSaved] = useState<IAdminBrand>(instance);
  const [brand, setBrand] = useState<IAdminBrand>(instance);
  const [logo, setLogo] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);

  const dirty = !!logo || EDITABLE.some(key => brand[key] !== saved[key]);
  const failure = (code: string) => t(`errors.${code}`, { defaultValue: t('errors.unknown') });
  const patch = (next: Partial<IAdminBrand>) => setBrand(current => ({ ...current, ...next }));

  const save = async () => {
    setBusy(true);
    let error: string | null = null;
    let next = brand;
    if (logo) {
      const uploaded = await AdminBrandApi.uploadLogo(brand.key, logo);
      if (uploaded.ok) {
        next = { ...brand, logoUrl: uploaded.brand.logoUrl };
        setLogo(null);
      } else {
        error = uploaded.error;
      }
    }
    if (!error) {
      const result = await AdminBrandApi.save(brand.key, {
        name: brand.name,
        active: brand.active,
        title: brand.title,
        subtitle: brand.subtitle,
        maintenance: brand.maintenance,
        maintenanceText: brand.maintenanceText,
        maintenanceUntil: brand.maintenanceUntil ?? '',
      });
      if (result.ok) next = result.brand;
      else error = result.error;
    }
    setBrand(next);
    if (!error) setSaved(next);
    else if (next.logoUrl !== saved.logoUrl)
      setSaved(current => ({ ...current, logoUrl: next.logoUrl }));
    setBusy(false);
    if (error) return toast.error(failure(error));
    toast.success(t('saved'));
  };

  const remove = async () => {
    const result = await AdminBrandApi.remove(brand.key);
    if (result.ok) onRemoved();
    else toast.error(failure(result.error));
  };

  return { saved, brand, patch, logo, setLogo, busy, dirty, save, remove };
};

export type IInstanceEditor = ReturnType<typeof useInstanceEditor>;
