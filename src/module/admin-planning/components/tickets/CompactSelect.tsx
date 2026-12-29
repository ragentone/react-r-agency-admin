import { cn } from '@ui/lib/utils';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@ui/shad-cn/components/select.tsx';
import React from 'react';

/** Small select for the filter bar and the detail rows. */
export const CompactSelect: React.FC<{
  value: string;
  options: { value: string; label: React.ReactNode }[];
  onChange: (value: string) => void;
  label: string;
  disabled?: boolean;
  className?: string;
}> = ({ value, options, onChange, label, disabled, className }) => (
  <Select value={value} onValueChange={onChange} disabled={disabled}>
    <SelectTrigger aria-label={label} className={cn('border-border/50 shadow-none', className)}>
      <SelectValue />
    </SelectTrigger>
    <SelectContent>
      {options.map(option => (
        <SelectItem key={option.value} value={option.value} className="min-h-10">
          {option.label}
        </SelectItem>
      ))}
    </SelectContent>
  </Select>
);
