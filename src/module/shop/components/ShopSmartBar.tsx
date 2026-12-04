import { Button } from '@ui/shad-cn/components/button.tsx';
import { Plus } from 'lucide-react';
import React from 'react';

/** Shopware "smart bar": what the list holds on the left, the main action on the right. */
export const ShopSmartBar: React.FC<{
  info?: string;
  action: string;
  disabled?: boolean;
  onAction: () => void;
}> = ({ info, action, disabled, onAction }) => (
  <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
    <p aria-live="polite" className="text-body text-muted-foreground tabular-nums">
      {info}
    </p>
    <Button size="xl" className="w-full md:w-auto" disabled={disabled} onClick={onAction}>
      <Plus className="size-4" />
      {action}
    </Button>
  </div>
);
