import { Switch } from '@ui/shad-cn/components/switch.tsx';
import React from 'react';

export const ShopSwitchRow: React.FC<{
  label: string;
  hint?: string;
  error?: string | null;
  checked: boolean;
  disabled?: boolean;
  onChange: (checked: boolean) => void;
}> = ({ label, hint, error, checked, disabled, onChange }) => (
  <label
    data-invalid={error ? true : undefined}
    className="flex min-h-14 cursor-pointer items-center justify-between gap-4"
  >
    <span>
      <span className="block text-body font-bold">{label}</span>
      {hint && <span className="block text-caption text-muted-foreground">{hint}</span>}
      {error && (
        <span role="alert" className="block text-caption text-destructive">
          {error}
        </span>
      )}
    </span>
    <Switch checked={checked} disabled={disabled} onCheckedChange={onChange} />
  </label>
);
