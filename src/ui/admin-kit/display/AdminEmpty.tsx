import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@ui/shad-cn/components/empty.tsx';
import React from 'react';

interface IAdminEmptyProps {
  title: string;
  /** Optional line under the title: what is missing or what happened. */
  text?: string;
  /** Optional icon above the title. */
  icon?: React.ReactNode;
  /** Optional single next step, e.g. a button. */
  action?: React.ReactNode;
}

/** Nothing to show (empty list, missing record, failed load): title, text and at most one action. */
export const AdminEmpty: React.FC<IAdminEmptyProps> = ({ title, text, icon, action }) => (
  <Empty>
    <EmptyHeader>
      {icon && <EmptyMedia>{icon}</EmptyMedia>}
      <EmptyTitle>{title}</EmptyTitle>
      {text && <EmptyDescription>{text}</EmptyDescription>}
    </EmptyHeader>
    {action && <EmptyContent>{action}</EmptyContent>}
  </Empty>
);
