import { Checkbox } from '@ui/shad-cn/components/checkbox.tsx';
import React from 'react';

export const ShopCheckRow: React.FC<{
  label: string;
  checked: boolean;
  indent?: number;
  onChange: (checked: boolean) => void;
}> = ({ label, checked, indent = 0, onChange }) => (
  <label
    className="flex min-h-12 cursor-pointer items-center gap-3 border-b border-border/50 pr-3"
    style={{ paddingLeft: `${0.75 + indent * 1.5}rem` }}
  >
    <Checkbox
      checked={checked}
      onCheckedChange={next => onChange(next === true)}
      className="size-5"
    />
    <span className="truncate text-body">{label}</span>
  </label>
);
