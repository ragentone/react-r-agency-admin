import type { IAdminUser } from '@module/admin-user/types';
import { initials } from '@module/admin-user/utils';
import { cn } from '@ui/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@ui/shad-cn/components/avatar.tsx';
import React from 'react';

export const AdminAvatar: React.FC<{ user: IAdminUser; className?: string }> = ({
  user,
  className,
}) => (
  <Avatar className={cn('size-11', className)}>
    {user.avatarUrl && <AvatarImage src={user.avatarUrl} alt="" className="object-cover" />}
    <AvatarFallback className="bg-foreground/[0.08] text-caption font-bold">
      {initials(user.alias)}
    </AvatarFallback>
  </Avatar>
);
