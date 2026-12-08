import { javascript } from '@codemirror/lang-javascript';
import { useTheme } from '@core/theme';
import CodeMirror from '@uiw/react-codemirror';
import React from 'react';

/** JSX source of one mail, edited in CodeMirror at full height. */
export const MailerTemplateCode: React.FC<{ value: string; onChange: (value: string) => void }> = ({
  value,
  onChange,
}) => {
  const { theme } = useTheme();

  return (
    <div className="h-[calc(100dvh-14rem)] min-h-96 overflow-hidden rounded-xl border border-border/50">
      <CodeMirror
        value={value}
        height="100%"
        className="h-full"
        theme={theme === 'dark' ? 'dark' : 'light'}
        extensions={[javascript({ jsx: true, typescript: true })]}
        onChange={onChange}
      />
    </div>
  );
};
