import React from 'react';
import { useTranslation } from 'react-i18next';

import { focusField, type IIssue } from './flow.issues';

/** Summary of all problems above the form. Each line jumps to its field. */
export const FlowIssues: React.FC<{ issues: IIssue[] }> = ({ issues }) => {
  const { t } = useTranslation('flow');
  if (issues.length === 0) return null;
  return (
    <div
      role="alert"
      className="flex flex-col gap-2 rounded-xl border border-destructive/50 p-4 text-sm"
    >
      <p className="font-medium text-destructive">{t('form.issues', { count: issues.length })}</p>
      <ul className="ml-4 list-disc">
        {issues.map(issue => (
          <li key={issue.id}>
            <button
              type="button"
              className="text-left underline underline-offset-2"
              onClick={() => focusField(issue.id)}
            >
              {issue.text}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};
