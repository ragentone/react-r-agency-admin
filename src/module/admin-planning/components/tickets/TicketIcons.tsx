import { Minus, SquareCheck } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { KIND_ICONS, PRIORITY_ICONS, STATUS_ICONS } from '../../icons';
import type { ITicket } from '../../types';

export const KindIcon: React.FC<{ kind: ITicket['kind'] }> = ({ kind }) => {
  const { t } = useTranslation('admin-planning');
  const Icon = KIND_ICONS[kind] ?? SquareCheck;
  return <Icon role="img" aria-label={t(`kind.${kind}`)} className="size-4 shrink-0" />;
};

export const PriorityIcon: React.FC<{ priority: ITicket['priority'] }> = ({ priority }) => {
  const { t } = useTranslation('admin-planning');
  const Icon = PRIORITY_ICONS[priority] ?? Minus;
  return <Icon role="img" aria-label={t(`priority.${priority}`)} className="size-4 shrink-0" />;
};

export const StatusIcon: React.FC<{ status: ITicket['status']; className?: string }> = ({
  status,
  className = 'size-4',
}) => {
  const Icon = STATUS_ICONS[status] ?? Minus;
  return <Icon aria-hidden className={`shrink-0 ${className}`} />;
};
