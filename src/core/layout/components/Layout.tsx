import { useAuth } from '@core/auth/components/use.auth.ts';
import { CoreVariables } from '@core/core.variables.ts';
import { DockEntries } from '@core/dock/components';
import { DockManager } from '@core/dock/manager.ts';
import { useEvents } from '@core/event';
import { LayoutFooter, LayoutHeader } from '@core/layout';
import { MenuSectionDrawerHost, MenuSidebar } from '@core/menu/components';
import { useMeshState } from '@core/mesh/components/use.mesh.ts';
import { Outlet, useRouter } from '@tanstack/react-router';
import { AdminShellContext, type IAdminShell } from '@ui/admin-kit';
import { cn } from '@ui/lib';
import { Spinner } from '@ui/shad-cn/components/spinner.tsx';
import { useEffect, useMemo } from 'react';

/** Header controls of `AdminPage`: the dock entries move up, the dock itself steps aside. */
const useShellValue = (): IAdminShell => {
  const router = useRouter();
  return useMemo(
    () => ({
      leading: <DockEntries aligns={['left']} />,
      trailing: <DockEntries aligns={['right']} exclude={['scroll-top']} />,
      back: () => {
        if (window.history.length > 1) router.history.back();
        else void router.navigate({ to: CoreVariables.routePathHome });
      },
      claim: () => DockManager.hide(),
    }),
    [router]
  );
};

/**
 * Represents the main layout component for the application.
 * Mobile: content full height, floating dock at the bottom (menu + page actions, see core/dock).
 * From `md`: navigation sidebar left of the content. No page header / footer.
 * It is designed to occupy the full viewport dimensions and maintains a flexible column-oriented layout.
 * The content within the layout is rendered dynamically through the `Outlet` component.
 */
const Layout = () => {
  const { connected } = useMeshState();
  const { loaded } = useAuth();
  const { core } = useEvents();
  const shell = useShellValue();

  const renderOutlet = () => {
    if (!connected || !loaded) {
      return (
        <div className={'relative w-full h-full flex justify-center items-center'}>
          <Spinner className={'size-24'} />
        </div>
      );
    }
    return (
      <AdminShellContext.Provider value={shell}>
        <Outlet />
      </AdminShellContext.Provider>
    );
  };

  useEffect(() => {
    void core.emit('layout:rendered');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      className={cn('relative flex w-full h-full min-h-dvh max-h-dvh overflow-hidden')}
      style={{
        height: '100dvh',
        width: '100dvw',
        minHeight: '100dvh',
        maxHeight: '100dvh',
      }}
    >
      <MenuSidebar />
      <div className={'relative flex flex-col grow w-full min-h-0 overflow-hidden'}>
        <LayoutHeader loading={!connected || !loaded} />
        <div
          className={cn('relative grow min-w-0 h-full overflow-hidden', {
            'bg-gray-50': true,
            'dark:bg-transparent': true,
          })}
        >
          {renderOutlet()}
        </div>
        <LayoutFooter loading={!connected || !loaded} />
      </div>
      {/* Dock with registered buttons (menu, search, page actions …) – skeleton until loaded. */}
      {/* Bottom drawer of menu sections with `display: 'drawer'` (apps). */}
      <MenuSectionDrawerHost />
    </div>
  );
};

export { Layout };
