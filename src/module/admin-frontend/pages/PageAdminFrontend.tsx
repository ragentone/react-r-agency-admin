import { RoleGate } from '@core/auth/roles/RoleGate.tsx';
import { AdminNoAccess } from '@module/admin/components/AdminNoAccess';
import { RoutePage } from '@router/components';
import { ADMIN_SCROLL, AdminButton, AdminNotice, AdminPage } from '@ui/admin-kit';
import React, { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { TextBlockAdminApi } from '../../text-blocks/api';
import { AdminBrandApi, type IAdminBrand } from '../api';
import { BrandLogoField } from '../components/BrandLogoField';
import { BrandSubtitleField } from '../components/BrandSubtitleField';
import { ADMIN_FRONTEND_ROLES } from '../const';

const EMPTY: IAdminBrand = { logoUrl: null, subtitle: '', subtitleKey: null };

/** `/admin/frontend`: logo and subtitle of the start page. */
const FrontendForm: React.FC = () => {
  const { t } = useTranslation('admin-frontend');
  const [brand, setBrand] = useState<IAdminBrand>(EMPTY);
  const [blocks, setBlocks] = useState<{ key: string; title: string }[]>([]);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<{ tone: 'success' | 'error'; text: string } | null>(null);

  const errorText = useCallback(
    (code: string) => t(`errors.${code}`, { defaultValue: t('errors.unknown') }),
    [t]
  );

  useEffect(() => {
    void AdminBrandApi.get().then(result => {
      if (result.ok) setBrand(result.brand);
      else setNotice({ tone: 'error', text: errorText(result.error) });
    });
    void TextBlockAdminApi.list().then(result => {
      if (!result.ok) return;
      setBlocks(
        result.data
          .filter(block => block.visibility === 'public' && block.type !== 'html')
          .map(block => ({ key: block.key, title: block.title }))
      );
    });
  }, [errorText]);

  const upload = async (file: File) => {
    setBusy(true);
    const result = await AdminBrandApi.uploadLogo(file);
    setBusy(false);
    if (result.ok) {
      setBrand(result.brand);
      setNotice({ tone: 'success', text: t('saved') });
    } else {
      setNotice({ tone: 'error', text: errorText(result.error) });
    }
  };

  const save = async () => {
    setBusy(true);
    const result = await AdminBrandApi.save({
      subtitle: brand.subtitle,
      subtitleKey: brand.subtitleKey,
    });
    setBusy(false);
    if (result.ok) {
      setBrand(result.brand);
      setNotice({ tone: 'success', text: t('saved') });
    } else {
      setNotice({ tone: 'error', text: errorText(result.error) });
    }
  };

  return (
    <div className="flex flex-col gap-8">
      <BrandLogoField logoUrl={brand.logoUrl} busy={busy} onUpload={upload} />
      <BrandSubtitleField
        subtitle={brand.subtitle}
        subtitleKey={brand.subtitleKey}
        blocks={blocks}
        onSubtitle={value => setBrand({ ...brand, subtitle: value })}
        onSubtitleKey={key => setBrand({ ...brand, subtitleKey: key })}
      />
      {notice && (
        <AdminNotice
          tone={notice.tone}
          description={notice.text}
        />
      )}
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
