import { cn } from '@ui/lib/utils';
import { Checkbox } from '@ui/shad-cn/components/checkbox.tsx';
import { Label } from '@ui/shad-cn/components/label.tsx';
import React, { useId } from 'react';

/** Checkbox with text: 20 px box, the whole row is tappable (min. 44 px). */
export const AdminCheckBox: React.FC<{
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  description?: string;
  disabled?: boolean;
  id?: string;
  className?: string;
}> = ({ checked, onChange, label, description, disabled, id, className }) => {
  const generated = useId();
  const boxId = id ?? generated;
  return (
    <div className={cn('flex min-h-11 items-center gap-3', className)}>
      <Checkbox
        id={boxId}
        checked={checked}
        onCheckedChange={value => onChange(value === true)}
        disabled={disabled}
        className="size-5 rounded-md border-border"
      />
      <Label htmlFor={boxId} className="min-w-0 flex-1 flex-col items-start gap-1 leading-snug">
        <span className="text-body font-medium">{label}</span>
        {description && (
          <span className="text-caption font-normal text-muted-foreground">{description}</span>
        )}
      </Label>
    </div>
  );
};
