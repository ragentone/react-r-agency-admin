import { AdminNotice, AdminSection } from '@ui/admin-kit';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { TurnHint } from '../types';

/** What the configuration lacks; hidden when all is well. */
export const TurnHints: React.FC<{ hints: TurnHint[] }> = ({ hints }) => {
  const { t } = useTranslation('admin-turn');
  if (!hints.length) return null;
  return (
    <AdminSection title={t('hints.title')}>
      <div className="flex flex-col gap-2">
        {hints.map(hint => (
          <AdminNotice
            key={hint}
            tone="warning"
            title={t(`hints.${hint}.title`)}
            description={t(`hints.${hint}.text`)}
          />
        ))}
      </div>
    </AdminSection>
  );
};
