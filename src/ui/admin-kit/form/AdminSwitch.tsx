import { cn } from '@ui/lib/utils';
import { Label } from '@ui/shad-cn/components/label.tsx';
import { Switch } from '@ui/shad-cn/components/switch.tsx';
import React, { useId } from 'react';

/** On/off setting: label and hint left, switch right. The whole text is tappable (min. 48 px). */
export const AdminSwitch: React.FC<{
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  description?: string;
  disabled?: boolean;
  id?: string;
  className?: string;
}> = ({ checked, onChange, label, description, disabled, id, className }) => {
  const generated = useId();
  const switchId = id ?? generated;
  return (
    <div className={cn('flex min-h-12 items-center justify-between gap-4', className)}>
      <Label htmlFor={switchId} className="min-w-0 flex-1 flex-col items-start gap-1 leading-snug">
        <span className="text-body font-medium">{label}</span>
        {description && (
          <span className="text-caption font-normal text-muted-foreground">{description}</span>
        )}
      </Label>
      <Switch id={switchId} checked={checked} onCheckedChange={onChange} disabled={disabled} />
    </div>
  );
};
