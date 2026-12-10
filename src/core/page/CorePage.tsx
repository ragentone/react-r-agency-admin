import { RoutePage } from '@router/components';
import { ADMIN_SCROLL, AdminPage } from '@ui/admin-kit';
import type { ComponentProps } from 'react';

type CorePageProps = Omit<ComponentProps<typeof AdminPage>, 'slot'> & {
  /** Roles that may see the page (same as `RoutePage`). */
  userRole?: string[];
};

/**
 * Route page with the standard header (back, menu, avatar, notifications): `RoutePage` without
 * padding or scroll plus `AdminPage`. For pages outside the admin modules (auth, profile, 404 …).
 */
export const CorePage = ({ userRole, ...props }: CorePageProps) => (
  <RoutePage width="100%" scrollable={false} userRole={userRole} classes={{ scroll: ADMIN_SCROLL }}>
    <AdminPage {...props} slot="core-page" />
  </RoutePage>
);
