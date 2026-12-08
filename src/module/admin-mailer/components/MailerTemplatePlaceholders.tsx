import { Badge } from '@ui/shad-cn/components/badge.tsx';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { IMailPlaceholder } from '../types';

/** Values the mail reads from its context, from its mails.json entry. */
export const MailerTemplatePlaceholders: React.FC<{ items: IMailPlaceholder[] }> = ({ items }) => {
  const { t } = useTranslation('admin-mailer');

  return (
    <div className="mt-6 flex flex-col gap-3">
      <span className="font-bold">{t('info.placeholders')}</span>
      <ul className="flex flex-col divide-y divide-border/50 rounded-xl border border-border/50">
        {(items ?? []).map(item => (
          <li key={item.name} className="flex flex-col gap-1 p-3">
            <div className="flex flex-wrap items-center gap-2">
              <code className="font-mono text-sm font-bold">{item.name}</code>
              <Badge variant="outline" className="border-border/50">
                {item.required ? t('info.required') : t('info.optional')}
              </Badge>
            </div>
            <span>{item.label}</span>
            <span className="text-sm text-muted-foreground">{item.description}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};
