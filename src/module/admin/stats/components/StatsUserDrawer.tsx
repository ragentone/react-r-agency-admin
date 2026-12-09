import { AdminUserDrawer } from '@module/admin-user/components/AdminUserDrawer';
import { useAdminRoleUpdate, useAdminUser } from '@module/admin-user/hooks';
import React, { useEffect, useState } from 'react';

/** Opens the admin user drawer (roles, ban) for a user picked on the start page. */
export const StatsUserDrawer: React.FC<{
  userId: string | null;
  onClose: () => void;
}> = ({ userId, onClose }) => {
  const { user, setUser, load } = useAdminUser();
  const { saving, update } = useAdminRoleUpdate();
  // Last opened user: keeps the content while the drawer closes.
  const [shownId, setShownId] = useState(userId);
  if (userId && userId !== shownId) setShownId(userId);

  useEffect(() => {
    if (userId) void load(userId);
  }, [userId, load]);

  return (
    <AdminUserDrawer
      open={Boolean(userId)}
      onOpenChange={next => {
        if (!next) onClose();
      }}
      user={user && user.id === shownId ? user : null}
      saving={saving}
      onUpdate={update}
      onChanged={setUser}
    />
  );
};
