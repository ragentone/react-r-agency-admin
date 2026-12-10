import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { AdminNoAccess } from '@module/admin/components/AdminNoAccess';
import { RoutePage } from '@router/components';
import { ADMIN_SCROLL, AdminButton, AdminPage } from '@ui/admin-kit';
import React, { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { AdminBrandApi, type IAdminBrand } from '../api';
import { BrandLogoField } from '../components/BrandLogoField';
import { BrandTextField } from '../components/BrandTextField';
import { ADMIN_FRONTEND_ROLES } from '../const';

const EMPTY: IAdminBrand = { logoUrl: null, title: '', subtitle: '' };

/** `/admin/frontend`: logo, title and subtitle of the start page. */
const FrontendForm: React.FC = () => {
  const { t } = useTranslation('admin-frontend');
  const [brand, setBrand] = useState<IAdminBrand>(EMPTY);
  const [logo, setLogo] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);

  const errorText = useCallback(
    (code: string) => t(`errors.${code}`, { defaultValue: t('errors.unknown') }),
    [t]
  );

  useEffect(() => {
    void AdminBrandApi.get().then(result => {
      if (result.ok) setBrand(result.brand);
      else toast.error(errorText(result.error));
    });
  }, [errorText]);

  /** The logo is uploaded together with the texts, not when it is chosen. */
  const save = async () => {
    setBusy(true);
    let failure: string | null = null;
    let next = brand;
    if (logo) {
      const uploaded = await AdminBrandApi.uploadLogo(logo);
      if (uploaded.ok) next = { ...brand, logoUrl: uploaded.brand.logoUrl };
      else failure = uploaded.error;
    }
    if (!failure) {
      const saved = await AdminBrandApi.save({ title: brand.title, subtitle: brand.subtitle });
      if (saved.ok) {
        next = saved.brand;
        setLogo(null);
      } else {
        failure = saved.error;
      }
    }
    setBrand(next);
    setBusy(false);
    if (failure) toast.error(errorText(failure));
    else toast.success(t('saved'));
  };

  return (
    <div className="flex flex-col gap-8">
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
      <div className="flex justify-end">
        <AdminButton loading={busy} onClick={save}>
          {t('save')}
        </AdminButton>
      </div>
    </div>
  );
};

export const PageAdminFrontend: React.FC = () => {
  const { t } = useTranslation('admin-frontend');
  return (
    <RoutePage width="100%" scrollable={false} classes={{ scroll: ADMIN_SCROLL }}>
      <RoleGate roles={ADMIN_FRONTEND_ROLES} fallback={<AdminNoAccess />}>
        <AdminPage title={t('title')} description={t('description')} width="base">
          <FrontendForm />
        </AdminPage>
      </RoleGate>
    </RoutePage>
  );
};
