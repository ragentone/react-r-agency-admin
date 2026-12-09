import React from 'react';
import { useTranslation } from 'react-i18next';

import type { IJsxError } from '../types';

/** Problems of a JSX body from the server, each with its position. */
export const MailerJsxErrors: React.FC<{ errors: IJsxError[] }> = ({ errors }) => {
  const { t } = useTranslation('admin-mailer');
  if (!errors.length) return null;
  return (
    <ul className="flex max-h-32 shrink-0 flex-col gap-1 overflow-y-auto rounded-xl border border-destructive/50 p-3 text-destructive">
      {errors.map((item, index) => (
        <li key={`${item.line}-${item.column}-${index}`}>
          <span className="font-mono text-sm">{t('code.position', { line: item.line, column: item.column })}</span>{' '}
          {item.message}
        </li>
      ))}
    </ul>
  );
};
