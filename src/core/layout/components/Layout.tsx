import { useAuth } from '@core/auth/components/use.auth.ts';
import { CoreVariables } from '@core/core.variables.ts';
import { useEvents } from '@core/event';
import { LayoutFooter, LayoutHeader } from '@core/layout';
import {
  MenuDockButton,
  MenuSectionDrawerHost,
  MenuSettingsDrawerHost,
  MenuSidebar,
  MenuUserDockButton,
} from '@core/menu/components';
import { useMeshState } from '@core/mesh/components/use.mesh.ts';
import { NotifyBellButton } from '@core/notify/components';
import { Outlet, useRouter } from '@tanstack/react-router';
import { AdminShellContext, type IAdminShell } from '@ui/admin-kit';
import { cn } from '@ui/lib';
import { Spinner } from '@ui/shad-cn/components/spinner.tsx';
import { useEffect, useMemo } from 'react';

/** Header controls of `AdminPage`: menu and avatar left, notifications right. */
const useShellValue = (): IAdminShell => {
  const router = useRouter();
  return useMemo(
    () => ({
      leading: (
        <>
          <MenuDockButton />
          <MenuUserDockButton />
        </>
      ),
      trailing: <NotifyBellButton />,
      back: () => {
        if (window.history.length > 1) router.history.back();
        else void router.navigate({ to: CoreVariables.routePathHome });
      },
    }),
    [router]
  );
};

/**
 * Represents the main layout component for the application.
 * Mobile: content full height, every page brings its own header (`AdminPage`: menu, avatar, bell).
 * From `md`: navigation sidebar left of the content.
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
        <LayoutFooter />
      </div>
      <MenuSettingsDrawerHost />
      {/* Bottom drawer of menu sections with `display: 'drawer'` (apps). */}
      <MenuSectionDrawerHost />
    </div>
  );
};

export { Layout };
