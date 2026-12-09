import { Status, StatusIndicator, StatusLabel } from '@ui/shad-cn/components/status.tsx';
import React from 'react';

/** Colour only says the state: green ok, orange waiting, red failed, blue info, grey the rest. */
export type AdminTone = 'success' | 'warning' | 'error' | 'info' | 'default';

/** State of a record as a small pill with a dot. The caller passes the translated label. */
export const AdminStatusBadge: React.FC<{
  tone?: AdminTone;
  label: string;
  className?: string;
}> = ({ tone = 'default', label, className }) => (
  <Status variant={tone} className={className}>
    <StatusIndicator />
    <StatusLabel>{label}</StatusLabel>
  </Status>
);
