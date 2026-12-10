import { TextBlockPicker } from '@module/text-blocks/components/TextBlockPicker';
import { useTextBlocks } from '@module/text-blocks/use.text.blocks';
import { AdminField, AdminInput, AdminSection } from '@ui/admin-kit';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { BRAND_SUBTITLE_MAX, BRAND_TITLE_MAX } from '../const';

const TextField: React.FC<{
  id: string;
  label: string;
  placeholder?: string;
  hint: string;
  value: string;
  maxLength: number;
  onChange: (value: string) => void;
}> = ({ id, label, placeholder, hint, value, maxLength, onChange }) => {
  const { blocks } = useTextBlocks();
  return (
    <AdminField id={id} label={label} description={hint}>
      <div className="relative">
        <AdminInput
          id={id}
          value={value}
          maxLength={maxLength}
          placeholder={placeholder}
          onChange={event => onChange(event.target.value)}
          className="pr-12"
        />
        <div className="absolute inset-y-0 right-2 flex items-center">
          <TextBlockPicker blocks={blocks} onPick={token => onChange(value + token)} />
        </div>
      </div>
    </AdminField>
  );
};

/** Title and subtitle of the start page: own text, or a text block token (`{ }`) filled per language. */
export const BrandTextField: React.FC<{
  title: string;
  subtitle: string;
  onTitle: (value: string) => void;
  onSubtitle: (value: string) => void;
}> = ({ title, subtitle, onTitle, onSubtitle }) => {
  const { t } = useTranslation('admin-frontend');
  return (
    <AdminSection title={t('texts.section')}>
      <TextField
        id="brand-title"
        label={t('titleField.label')}
        placeholder={t('titleField.placeholder')}
        hint={t('titleField.hint')}
        value={title}
        maxLength={BRAND_TITLE_MAX}
        onChange={onTitle}
      />
      <TextField
        id="brand-subtitle"
        label={t('subtitle.label')}
        placeholder={t('subtitle.placeholder')}
        hint={t('subtitle.hint')}
        value={subtitle}
        maxLength={BRAND_SUBTITLE_MAX}
        onChange={onSubtitle}
      />
    </AdminSection>
  );
};
