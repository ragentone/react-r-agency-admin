import { initials } from '@module/admin-user/utils';
import { cn } from '@ui/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@ui/shad-cn/components/avatar.tsx';
import React from 'react';

import type { IReportPerson } from '../types';

/** Avatar of a person; a deleted account shows "?". */
export const ReportAvatar: React.FC<{ person: IReportPerson | null; className?: string }> = ({
  person,
  className,
}) => (
  <Avatar className={cn('size-9', className)}>
    {person?.avatarUrl && <AvatarImage src={person.avatarUrl} alt="" className="object-cover" />}
    <AvatarFallback className="bg-foreground/[0.08] text-caption font-bold">
      {initials(person?.alias ?? '')}
    </AvatarFallback>
  </Avatar>
);
