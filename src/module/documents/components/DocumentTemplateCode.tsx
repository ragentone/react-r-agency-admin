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
  required?: string[];
  onChange: (value: string) => void;
}> = ({ value, placeholders, required, onChange }) => {
  const { theme } = useTheme();
  const viewRef = useRef<EditorView | null>(null);
  const insert = (name: string) => {
    const view = viewRef.current;
    if (!view) return;
    view.dispatch(view.state.replaceSelection(`{${name}}`));
    view.focus();
  };
  const extensions = useMemo(
    () => [javascript({ jsx: true }), autocompletion({ override: documentJsxCompletions(placeholders) })],
    [placeholders]
  );

  return (
    <div className="flex flex-col gap-2">
      <div className="relative h-[calc(100dvh-12.5rem)] min-h-96 overflow-hidden rounded-xl border border-border/50">
        <div className="absolute right-3 top-3 z-10">
          <DocumentPlaceholderMenu placeholders={placeholders} required={required} onPick={insert} />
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
      {!value.trim() && <p className="text-muted-foreground">Die Vorlage ist leer.</p>}
    </div>
  );
};
