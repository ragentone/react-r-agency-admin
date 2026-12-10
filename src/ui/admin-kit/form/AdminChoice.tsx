import { ToggleGroup, ToggleGroupItem } from '@ui/shad-cn/components/toggle-group.tsx';
import React, { useId } from 'react';

import { AdminField, type IAdminFieldProps } from './AdminField';

export interface IAdminChoiceOption {
  value: string;
  label: string;
}

export interface IAdminChoiceProps extends IAdminFieldProps {
  id?: string;
  value: string;
  options: IAdminChoiceOption[];
  onChange: (value: string) => void;
  disabled?: boolean;
}

/** Few options side by side (segmented control). Each segment is 44 px tall. Use `AdminSelect` for long lists. */
export const AdminChoice: React.FC<IAdminChoiceProps> = ({
  id,
  value,
  options,
  onChange,
  disabled,
  label,
  description,
  error,
  required,
}) => {
  const generated = useId();
  return (
    <AdminField
      id={id ?? generated}
      label={label}
      description={description}
      error={error}
      required={required}
    >
      <ToggleGroup
        type="single"
        value={value}
        disabled={disabled}
        onValueChange={next => next && onChange(next)}
        className="flex w-full rounded-xl border border-border/50 p-1"
      >
        {options.map(option => (
          <ToggleGroupItem
            key={option.value}
            value={option.value}
            aria-label={option.label}
            className="h-10 flex-1 rounded-lg"
          >
            {option.label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </AdminField>
  );
};
