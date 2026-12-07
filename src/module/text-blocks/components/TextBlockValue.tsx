import { LazyHtmlEditor } from '@core/editor/html/lazy.html-editor.tsx';
import { Input } from '@ui/shad-cn/components/input.tsx';
import { Textarea } from '@ui/shad-cn/components/textarea.tsx';
import React from 'react';

import { TEXT_BLOCK_LIMITS } from '../const';
import type { TextBlockType } from '../types';

/** Editor of a value, by its type: one line, several lines, or HTML. */
export const TextBlockValue: React.FC<{
  id: string;
  type: TextBlockType;
  value: string;
  onChange: (value: string) => void;
}> = ({ id, type, value, onChange }) => {
  if (type === 'html') {
    return (
      <LazyHtmlEditor
        id={id}
        value={value}
        onChange={onChange}
        headingLevels={[2, 3, 4]}
        features={{ preset: 'basic', emoji: false }}
        minHeight={220}
        stickyToolbar
        className="rounded-xl"
      />
    );
  }
  if (type === 'longText') {
    return (
      <Textarea
        id={id}
        value={value}
        maxLength={TEXT_BLOCK_LIMITS.longText}
        onChange={event => onChange(event.target.value)}
        className="min-h-40 rounded-xl border-border/50 text-base"
      />
    );
  }
  return (
    <Input
      id={id}
      value={value}
      maxLength={TEXT_BLOCK_LIMITS.text}
      onChange={event => onChange(event.target.value)}
      className="h-12 rounded-xl border-border/50 text-base"
    />
  );
};
