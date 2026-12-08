import { autocompletion } from '@codemirror/autocomplete';
import { javascript } from '@codemirror/lang-javascript';
import { useTheme } from '@core/theme';
import CodeMirror, { type EditorView } from '@uiw/react-codemirror';
import React, { useMemo, useRef } from 'react';
import { useTranslation } from 'react-i18next';

import type { IMailPlaceholder } from '../types';
import { mailJsxCompletions } from './mailer-jsx-completions';
import { MailerPlaceholderMenu } from './MailerPlaceholderMenu';

/** JSX body of one mail in CodeMirror at full height, with completion for placeholders, filters and mail kit. */
export const MailerTemplateCode: React.FC<{
  value: string;
  placeholders: IMailPlaceholder[];
  onChange: (value: string) => void;
}> = ({ value, placeholders, onChange }) => {
  const { theme } = useTheme();
  const { t } = useTranslation('admin-mailer');
  const viewRef = useRef<EditorView | null>(null);
  const insert = (name: string) => {
    const view = viewRef.current;
    if (!view) return;
    view.dispatch(view.state.replaceSelection(`{${name}}`));
    view.focus();
  };
  const extensions = useMemo(
    () => [
      javascript({ jsx: true }),
      autocompletion({ override: mailJsxCompletions(placeholders ?? []) }),
    ],
    [placeholders]
  );

  return (
    <div className="flex flex-col gap-2">
      <div>
        <MailerPlaceholderMenu placeholders={placeholders ?? []} onPick={insert} />
      </div>
      <div className="h-[calc(100dvh-15.5rem)] min-h-96 rounded-xl border border-border/50">
        <CodeMirror
          value={value}
          height="100%"
          className="h-full"
          theme={theme === 'dark' ? 'dark' : 'light'}
          extensions={extensions}
          onChange={onChange}
          onCreateEditor={view => {
            viewRef.current = view;
          }}
        />
      </div>
      {!value.trim() && <p className="text-muted-foreground">{t('code.empty')}</p>}
    </div>
  );
};
