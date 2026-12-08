import { autocompletion } from '@codemirror/autocomplete';
import { javascript } from '@codemirror/lang-javascript';
import { useTheme } from '@core/theme';
import CodeMirror from '@uiw/react-codemirror';
import React, { useMemo } from 'react';

import type { IMailPlaceholder, ITranslationEntry } from '../types';
import { mailCompletions } from './mailer-completions';

/** JSX source of one mail, edited in CodeMirror at full height, with placeholder completion. */
export const MailerTemplateCode: React.FC<{
  value: string;
  placeholders: IMailPlaceholder[];
  translations: ITranslationEntry[];
  onChange: (value: string) => void;
}> = ({ value, placeholders, translations, onChange }) => {
  const { theme } = useTheme();
  const extensions = useMemo(
    () => [
      javascript({ jsx: true, typescript: true }),
      autocompletion({ override: mailCompletions(placeholders ?? [], translations ?? []) }),
    ],
    [placeholders, translations]
  );

  return (
    <div className="h-[calc(100dvh-14rem)] min-h-96 rounded-xl border border-border/50">
      <CodeMirror
        value={value}
        height="100%"
        className="h-full"
        theme={theme === 'dark' ? 'dark' : 'light'}
        extensions={extensions}
        onChange={onChange}
      />
    </div>
  );
};
