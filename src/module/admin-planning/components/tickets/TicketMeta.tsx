import { Clock, FileText, Languages, Monitor, Tag, UserRound } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { ITicket } from '../../types';

const ICONS = {
  reporter: UserRound,
  page: FileText,
  version: Tag,
  device: Monitor,
  locale: Languages,
  opened: Clock,
};

/** Read-only facts: who, where and when. */
export const TicketMeta: React.FC<{ ticket: ITicket }> = ({ ticket }) => {
  const { t, i18n } = useTranslation('admin-planning');
  const info = (
    [
      ['reporter', ticket.origin === 'user' ? ticket.reporter?.alias : t('origin.admin')],
      ['page', ticket.page],
      ['version', ticket.appVersion],
      ['device', ticket.device],
      ['locale', ticket.locale],
      ['opened', new Date(ticket.openedAt).toLocaleString(i18n.language)],
    ] as [keyof typeof ICONS, string | undefined][]
  ).filter(([, value]) => Boolean(value));

  return (
    <dl className="mt-2 flex flex-col gap-2 border-t border-border/50 pt-3 text-sm">
      {info.map(([key, value]) => (
        <div key={key} className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-2">
          <dt className="flex items-center gap-2 text-muted-foreground">
            {React.createElement(ICONS[key], { className: 'size-4', 'aria-hidden': true })}
            {t(`field.${key}`)}
          </dt>
          <dd className="wrap-break-word">{value}</dd>
        </div>
      ))}
    </dl>
  );
};
