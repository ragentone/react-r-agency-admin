import { LazyHtmlEditor } from '@core/editor/html/lazy.html-editor.tsx';
import { Input } from '@ui/shad-cn/components/input.tsx';
import { Textarea } from '@ui/shad-cn/components/textarea.tsx';
import React from 'react';

import { TEXT_BLOCK_LIMITS } from '../const';
import type { ITextBlockItem, TextBlockType } from '../types';
import { TextBlockPicker } from './TextBlockPicker';

/** Editor of a value, by its type: one line, several lines, or HTML. Every type can embed other blocks. */
export const TextBlockValue: React.FC<{
  id: string;
  type: TextBlockType;
  value: string;
  blocks: ITextBlockItem[];
  /** Key of the block being edited (not offered as an embed). */
  exclude: string | null;
  onChange: (value: string) => void;
}> = ({ id, type, value, blocks, exclude, onChange }) => {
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
        toolbarExtras={editor => (
          <TextBlockPicker
            blocks={blocks}
            exclude={exclude}
            onPick={token => editor.chain().focus().insertContent(token).run()}
          />
        )}
      />
    );
  }
  const append = (token: string) => onChange(value + token);
  const picker = (
    <TextBlockPicker blocks={blocks} exclude={exclude} onPick={append} />
  );
  if (type === 'longText') {
    return (
      <div className="flex items-start gap-2">
        <Textarea
          id={id}
          value={value}
          maxLength={TEXT_BLOCK_LIMITS.longText}
          onChange={event => onChange(event.target.value)}
          className="min-h-40 flex-1 rounded-xl border-border/50 text-base"
        />
        {picker}
      </div>
    );
  }
  return (
    <div className="flex items-center gap-2">
      <Input
        id={id}
        value={value}
        maxLength={TEXT_BLOCK_LIMITS.text}
        onChange={event => onChange(event.target.value)}
        className="h-12 flex-1 rounded-xl border-border/50 text-base"
      />
      {picker}
    </div>
  );
};
