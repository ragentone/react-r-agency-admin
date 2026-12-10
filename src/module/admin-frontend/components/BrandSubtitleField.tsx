import { AdminInput, AdminSection, AdminSelect } from '@ui/admin-kit';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { BRAND_SUBTITLE_MAX } from '../const';

export const NO_TEXT_BLOCK = '__none__';

/** Own subtitle, or a public text block (per language) that replaces it. */
export const BrandSubtitleField: React.FC<{
  subtitle: string;
  subtitleKey: string | null;
  blocks: { key: string; title: string }[];
  onSubtitle: (value: string) => void;
  onSubtitleKey: (key: string | null) => void;
}> = ({ subtitle, subtitleKey, blocks, onSubtitle, onSubtitleKey }) => {
  const { t } = useTranslation('admin-frontend');
  return (
    <AdminSection title={t('subtitle.section')}>
      <AdminInput
        id="brand-subtitle"
        label={t('subtitle.label')}
        value={subtitle}
        maxLength={BRAND_SUBTITLE_MAX}
        placeholder={t('subtitle.placeholder')}
        onChange={event => onSubtitle(event.target.value)}
      />
      <AdminSelect
        id="brand-subtitle-block"
        label={t('subtitleBlock.label')}
        value={subtitleKey ?? NO_TEXT_BLOCK}
        options={[
          { value: NO_TEXT_BLOCK, label: t('subtitleBlock.none') },
          ...blocks.map(block => ({ value: block.key, label: block.title || block.key })),
        ]}
        onChange={next => onSubtitleKey(next === NO_TEXT_BLOCK ? null : next)}
      />
    </AdminSection>
  );
};
