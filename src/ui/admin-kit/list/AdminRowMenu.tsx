import { Button } from '@ui/shad-cn/components/button.tsx';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@ui/shad-cn/components/dropdown-menu.tsx';
import { type LucideIcon,MoreHorizontal } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { AdminConfirm } from '../detail/AdminConfirm';

export interface IAdminRowMenuItem {
  key: string;
  label: string;
  icon?: LucideIcon;
  destructive?: boolean;
  disabled?: boolean;
  /** Irreversible action: a confirmation runs first. */
  confirm?: { title: string; description: string; confirmLabel?: string };
  onSelect: () => void | Promise<void>;
}

interface IAdminRowMenuProps {
  items: IAdminRowMenuItem[];
  /** Accessible name of the ⋯ button. */
  label?: string;
}

/** The ⋯ menu of a list row. Items with `confirm` ask before they run. */
export const AdminRowMenu: React.FC<IAdminRowMenuProps> = ({ items, label }) => {
  const { t } = useTranslation('base');
  const [pending, setPending] = useState<IAdminRowMenuItem | null>(null);

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon-md" aria-label={label ?? t('adminKit.row.actions')}>
            <MoreHorizontal aria-hidden />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="min-w-44 border-border/50">
          {items.map(item => {
            const Icon = item.icon;
            return (
              <DropdownMenuItem
                key={item.key}
                disabled={item.disabled}
                variant={item.destructive ? 'destructive' : 'default'}
                className="min-h-11"
                onSelect={() => (item.confirm ? setPending(item) : void item.onSelect())}
              >
                {Icon && <Icon aria-hidden />}
                {item.label}
              </DropdownMenuItem>
            );
          })}
        </DropdownMenuContent>
      </DropdownMenu>
      {pending?.confirm && (
        <AdminConfirm
          open
          onOpenChange={open => !open && setPending(null)}
          title={pending.confirm.title}
          description={pending.confirm.description}
          confirmLabel={pending.confirm.confirmLabel}
          destructive={pending.destructive}
          onConfirm={() => pending.onSelect()}
        />
      )}
    </>
  );
};
