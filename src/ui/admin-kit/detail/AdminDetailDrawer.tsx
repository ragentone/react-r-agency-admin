import { AppFormDrawer } from '@ui/patterns/drawer';
import { Tabs, TabsContent } from '@ui/shad-cn/components/tabs.tsx';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { ADMIN_DETAIL_DRAWER, ADMIN_DETAIL_DRAWER_NARROW } from '../const';
import { AdminTabsBar, type IAdminTab } from '../display/AdminTabsBar';
import { AdminLoadState } from '../list/AdminLoadState';
import { useAdminDrawerSide } from './use-admin-drawer-side';

export interface IAdminDetailTab extends IAdminTab {
  content: React.ReactNode;
}

interface IAdminDetailDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  /** Record is loaded; until then a skeleton (or the error) is shown. */
  loaded: boolean;
  error?: string | null;
  onRetry?: () => void;
  /** Tabs with their content. Without tabs the `children` are shown. */
  tabs?: IAdminDetailTab[];
  tabsLabel?: string;
  children?: React.ReactNode;
  /** Without `onSave` the drawer is read-only (no button). */
  onSave?: () => void | Promise<void>;
  dirty?: boolean;
  /** Required fields are filled; the button stays off until true. */
  valid?: boolean;
  busy?: boolean;
  saveLabel?: string;
  /** Narrow drawer (28 rem) instead of the wide one (56 rem). */
  narrow?: boolean;
  /** Extra button next to save, e.g. reset. */
  secondaryAction?: React.ReactNode;
  /** Red save button, for deleting and other irreversible actions. */
  destructive?: boolean;
}

/** Detail view of a list row: wide drawer from the right, optional tabs, save only when changed. */
export const AdminDetailDrawer: React.FC<IAdminDetailDrawerProps> = ({
  open,
  onOpenChange,
  title,
  description,
  loaded,
  error = null,
  onRetry,
  tabs,
  tabsLabel,
  children,
  onSave,
  dirty = false,
  valid = true,
  busy = false,
  saveLabel,
  narrow = false,
  secondaryAction,
  destructive = false,
}) => {
  const { t } = useTranslation('base');
  const side = useAdminDrawerSide();
  return (
    <AppFormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={title}
      description={description}
      size="full"
      direction={side}
      contentProps={
        side === 'right' ? (narrow ? ADMIN_DETAIL_DRAWER_NARROW : ADMIN_DETAIL_DRAWER) : undefined
      }
      busy={busy}
      submitLabel={onSave ? (saveLabel ?? t('adminKit.save')) : undefined}
      submitDisabled={!dirty || !valid}
      onSubmit={() => void onSave?.()}
      secondaryAction={secondaryAction}
      submitVariant={destructive ? 'destructive' : undefined}
    >
      {!loaded && <AdminLoadState error={error} onRetry={onRetry ?? (() => undefined)} />}
      {loaded && tabs && (
        <Tabs defaultValue={tabs[0]?.value} className="flex flex-col gap-4">
          <AdminTabsBar tabs={tabs} fill label={tabsLabel ?? t('adminKit.detail.tabs')} />
          {tabs.map(tab => (
            <TabsContent key={tab.value} value={tab.value} className="mt-0">
              {tab.content}
            </TabsContent>
          ))}
        </Tabs>
      )}
      {loaded && !tabs && children}
    </AppFormDrawer>
  );
};
