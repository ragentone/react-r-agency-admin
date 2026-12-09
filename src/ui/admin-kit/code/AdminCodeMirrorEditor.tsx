import { useTheme } from '@core/theme';
import { cn } from '@ui/lib/utils';
import CodeMirror, { type ReactCodeMirrorProps } from '@uiw/react-codemirror';
import React from 'react';

export interface IAdminCodeMirrorEditorProps {
  value: string;
  onChange: (value: string) => void;
  /** Language and other CodeMirror extensions, e.g. `javascript()`. */
  extensions?: ReactCodeMirrorProps['extensions'];
  readOnly?: boolean;
  className?: string;
}

/** Code editor in a bordered box that fills its parent. Follows the app's light or dark theme. */
export const AdminCodeMirrorEditor: React.FC<IAdminCodeMirrorEditorProps> = ({
  value,
  onChange,
  extensions,
  readOnly = false,
  className,
}) => {
  const { theme } = useTheme();
  return (
    <div
      className={cn(
        'min-h-0 min-w-0 flex-1 overflow-hidden rounded-md border border-border/50',
        className
      )}
    >
      <CodeMirror
        value={value}
        height="100%"
        className="h-full"
        theme={theme === 'dark' ? 'dark' : 'light'}
        extensions={extensions}
        editable={!readOnly}
        onChange={onChange}
        basicSetup={{ foldGutter: false }}
      />
    </div>
  );
};
