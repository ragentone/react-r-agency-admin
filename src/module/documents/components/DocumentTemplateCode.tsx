import { autocompletion } from '@codemirror/autocomplete';
import { javascript } from '@codemirror/lang-javascript';
import { useTheme } from '@core/theme';
import CodeMirror, { type EditorView } from '@uiw/react-codemirror';
import React, { useMemo, useRef } from 'react';

import { documentJsxCompletions } from './document-jsx-completions';
import { DocumentPlaceholderMenu } from './DocumentPlaceholderMenu';

/** JSX of a document type in CodeMirror at full height, with completion for placeholders and the document kit. */
export const DocumentTemplateCode: React.FC<{
  value: string;
  placeholders: string[];
  onChange: (value: string) => void;
}> = ({ value, placeholders, onChange }) => {
  const { theme } = useTheme();
  const viewRef = useRef<EditorView | null>(null);
  const extensions = useMemo(
    () => [javascript({ jsx: true }), autocompletion({ override: documentJsxCompletions(placeholders) })],
    [placeholders]
  );

  const insert = (name: string) => {
    const view = viewRef.current;
    if (!view) return;
    view.dispatch(view.state.replaceSelection(`{${name}}`));
    view.focus();
  };

  return (
    <div className="relative h-[calc(100dvh-10.5rem)] min-h-96 [&_.cm-gutters]:!bg-background [&_.cm-gutters]:!border-border/50">
      <div className="absolute right-3 top-3 z-10">
        <DocumentPlaceholderMenu placeholders={placeholders} onPick={insert} />
      </div>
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
  );
};
