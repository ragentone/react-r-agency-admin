import { Button } from '@ui/shad-cn/components/button.tsx';
import { Plus } from 'lucide-react';
import React from 'react';

import { ShopGlobalSearch } from './ShopGlobalSearch';

/** Shopware "smart bar": what the list holds on the left, search and the main action on the right. */
export const ShopSmartBar: React.FC<{
  info?: string;
  action: string;
  disabled?: boolean;
  /** Shows the global search next to the action. */
  search?: boolean;
  onAction: () => void;
}> = ({ info, action, disabled, search = false, onAction }) => (
  <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
    <p aria-live="polite" className="text-body text-muted-foreground tabular-nums">
      {info}
    </p>
    <div className="flex items-center gap-2">
      {search && <ShopGlobalSearch />}
      <Button size="xl" className="flex-1 md:flex-none" disabled={disabled} onClick={onAction}>
        <Plus className="size-4" />
        {action}
      </Button>
    </div>
  </div>
);
