import { AdminSection } from '@ui/admin-kit';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { BRAND_SUBTITLE_MAX, BRAND_TITLE_MAX } from '../const';
import { TextBlockField } from './TextBlockField';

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
      <TextBlockField
        id="brand-title"
        label={t('titleField.label')}
        placeholder={t('titleField.placeholder')}
        hint={t('titleField.hint')}
        value={title}
        maxLength={BRAND_TITLE_MAX}
        onChange={onTitle}
      />
      <TextBlockField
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
