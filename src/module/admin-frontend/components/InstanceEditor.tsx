import { AdminButton, AdminConfirm, AdminInput, AdminSection, AdminSwitch } from '@ui/admin-kit';
import { Trash2 } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { BRAND_NAME_MAX } from '../const';
import { BrandLogoField } from './BrandLogoField';
import { BrandTextField } from './BrandTextField';
import { MaintenanceSection } from './MaintenanceSection';
import type { IInstanceEditor } from './use-instance-editor';

/** Form of one instance: sections divided by thin lines, danger zone last. Save sits in the page footer. */
export const InstanceEditor: React.FC<{ editor: IInstanceEditor }> = ({ editor }) => {
  const { t } = useTranslation('admin-frontend');
  const { brand, patch } = editor;
  const [confirm, setConfirm] = useState(false);
  const [deactivate, setDeactivate] = useState(false);

  return (
    <div className="flex flex-col divide-y divide-border/50 [&>section]:py-6 [&>section:first-child]:pt-0 [&>section:last-child]:pb-0">
      <AdminSection title={t('instance.section')}>
        <AdminInput
          id="instance-domain"
          label={t('instance.domain')}
          description={t('instance.domainHint')}
          value={brand.key}
          readOnly
          className="bg-secondary/50 font-mono"
        />
        <AdminInput
          id="instance-name"
          label={t('instance.name')}
          value={brand.name}
          maxLength={BRAND_NAME_MAX}
          onChange={event => patch({ name: event.target.value })}
        />
        <AdminSwitch
          checked={brand.active}
          label={t('instance.active')}
          description={t('instance.activeHint')}
          onChange={active => (active ? patch({ active }) : setDeactivate(true))}
        />
      </AdminSection>
      <BrandLogoField
        logoUrl={brand.logoUrl}
        pending={editor.logo}
        busy={editor.busy}
        onPick={editor.setLogo}
        onError={text => toast.error(text)}
      />
      <BrandTextField
        title={brand.title}
        subtitle={brand.subtitle}
        onTitle={title => patch({ title })}
        onSubtitle={subtitle => patch({ subtitle })}
      />
      <MaintenanceSection
        enabled={brand.maintenance}
        text={brand.maintenanceText}
        until={brand.maintenanceUntil}
        onEnabled={maintenance => patch({ maintenance })}
        onText={maintenanceText => patch({ maintenanceText })}
        onUntil={maintenanceUntil => patch({ maintenanceUntil })}
      />
      <AdminSection title={t('instance.danger')} description={t('instance.removeText')}>
        <div>
          <AdminButton
            variant="outline"
            icon={<Trash2 className="size-4" />}
            className="text-destructive"
            disabled={editor.busy}
            onClick={() => setConfirm(true)}
          >
            {t('instance.remove')}
          </AdminButton>
        </div>
      </AdminSection>
      <AdminConfirm
        open={confirm}
        onOpenChange={setConfirm}
        title={t('instance.removeTitle', { key: brand.key })}
        description={t('instance.removeText')}
        confirmLabel={t('instance.remove')}
        destructive
        onConfirm={editor.remove}
      />
      <AdminConfirm
        open={deactivate}
        onOpenChange={setDeactivate}
        title={t('instance.deactivateTitle', { key: brand.key })}
        description={t('instance.deactivateText')}
        confirmLabel={t('instance.deactivate')}
        destructive
        onConfirm={() => {
          patch({ active: false });
          setDeactivate(false);
        }}
      />
    </div>
  );
};
