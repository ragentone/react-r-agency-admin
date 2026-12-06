import { Input } from '@ui/shad-cn/components/input.tsx';
import { Search } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

/** Search field of the admin lists: number, name or email. */
export const ShopSearchInput: React.FC<{
  value: string;
  onChange: (value: string) => void;
}> = ({ value, onChange }) => {
  const { t } = useTranslation('shop');
  const label = t('orders.search.placeholder');
  return (
    <div className="relative min-w-0 flex-1 sm:max-w-sm">
      <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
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
