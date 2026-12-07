import { autocompletion, type CompletionContext, type CompletionResult } from '@codemirror/autocomplete';
import CodeMirror from '@uiw/react-codemirror';
import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

/** Placeholders the flow mails replace (see runtime utils/flow.helpers.ts). */
const PLACEHOLDERS = ['number', 'name', 'email', 'status', 'total'] as const;

/** Multi-line text with auto-completion of the placeholders: type `{` to see them. */
export const ShopPlaceholderEditor: React.FC<{
  value: string;
  onChange: (value: string) => void;
}> = ({ value, onChange }) => {
  const { t } = useTranslation('shop');

  const extensions = useMemo(() => {
    const source = (context: CompletionContext): CompletionResult | null => {
      const word = context.matchBefore(/\{\w*/);
      if (!word || (word.from === word.to && !context.explicit)) return null;
      return {
        from: word.from,
        options: PLACEHOLDERS.map(key => ({
          label: `{${key}}`,
          detail: t(`flows.placeholderHints.${key}`),
          type: 'variable',
        })),
      };
    };
    return [autocompletion({ override: [source], activateOnTyping: true })];
  }, [t]);

  return (
    <div className="overflow-hidden rounded-md border border-border/50">
      <CodeMirror
        value={value}
        onChange={onChange}
        extensions={extensions}
        placeholder={t('flows.editorPlaceholder')}
        minHeight="7rem"
        basicSetup={{
          closeBrackets: false,
          autocompletion: false,
          lineNumbers: false,
          foldGutter: false,
          highlightActiveLine: false,
          highlightActiveLineGutter: false,
        }}
        className="text-sm"
      />
    </div>
  );
};
