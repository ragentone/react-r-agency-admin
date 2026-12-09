import { Input } from '@ui/shad-cn/components/input.tsx';
import { Search } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

/** Search field above an admin list. */
export const AdminSearchInput: React.FC<{
  value: string;
  onChange: (value: string) => void;
  /** Replaces the default "Search" text (e.g. "Number, name or e-mail"). */
  placeholder?: string;
}> = ({ value, onChange, placeholder }) => {
  const { t } = useTranslation('base');
  const label = placeholder ?? t('adminKit.search');
  return (
    <div className="relative min-w-0 flex-1 sm:max-w-sm">
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
      />
      <Input
        size="xl"
        type="search"
        aria-label={label}
        placeholder={label}
        value={value}
        onChange={event => onChange(event.target.value)}
        className="h-10 rounded-md border-border/50 pl-9"
      />
    </div>
  );
};
