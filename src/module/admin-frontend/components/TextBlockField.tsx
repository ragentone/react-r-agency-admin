import { TextBlockPicker } from '@module/text-blocks/components/TextBlockPicker';
import { useTextBlocks } from '@module/text-blocks/use.text.blocks';
import { AdminField, AdminInput } from '@ui/admin-kit';
import React from 'react';

/** Text input with a text block picker on the right: a picked block is appended as `{ key }`. */
export const TextBlockField: React.FC<{
  id: string;
  label: string;
  placeholder?: string;
  hint: string;
  value: string;
  maxLength: number;
  onChange: (value: string) => void;
}> = ({ id, label, placeholder, hint, value, maxLength, onChange }) => {
  const { blocks } = useTextBlocks();
  return (
    <AdminField id={id} label={label} description={hint}>
      <div className="relative">
        <AdminInput
          id={id}
          value={value}
          maxLength={maxLength}
          placeholder={placeholder}
          onChange={event => onChange(event.target.value)}
          className="pr-12"
        />
        <div className="absolute inset-y-0 right-2 flex items-center">
          <TextBlockPicker blocks={blocks} onPick={token => onChange(value + token)} />
        </div>
      </div>
    </AdminField>
  );
};
