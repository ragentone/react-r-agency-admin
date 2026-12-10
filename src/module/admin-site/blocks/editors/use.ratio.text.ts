import { useTranslation } from 'react-i18next';

import { type ImageRatio } from '../types';

/** "16/9" → "16:9", `auto` → "Original". */
export const useRatioText = () => {
  const { t } = useTranslation('admin-site');
  return (ratio: ImageRatio) =>
    ratio === 'auto' ? t('blocks.ratio.auto') : ratio.replace('/', ':');
};
