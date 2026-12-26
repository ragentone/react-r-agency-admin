import { AdminKpi } from '@ui/admin-kit';
import { CalendarDays, Phone, Radio, Waypoints } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { ITurnCallStats, ITurnServerState, ITurnStatus } from '../types';

/** STUN, TURN and calls at a glance. */
export const TurnTiles: React.FC<{ status: ITurnStatus }> = ({ status }) => {
  const { t } = useTranslation('admin-turn');

  const server = (kind: 'stun' | 'turn') => {
    const list: ITurnServerState[] = status.servers.filter(item => item.scheme.startsWith(kind));
    const online = list.filter(item => item.ok);
    const fastest = Math.min(...online.map(item => item.ms ?? Infinity));
    if (!list.length) return { value: '–', hint: t('state.missing') };
    if (!online.length) {
      const { error } = list[0];
      const value = t(error === 'unreachable' ? 'state.offline' : 'state.failed');
      return { value, hint: t(`errors.${error}`) };
    }
    return {
      value: t('state.online'),
      hint: Number.isFinite(fastest) ? t('tiles.answer', { ms: fastest }) : undefined,
    };
  };
  const calls = (stats?: ITurnCallStats) =>
    stats
      ? {
          value: stats.total,
          hint: t('tiles.calls', {
            answered: stats.answered,
            minutes: Math.round(stats.seconds / 60),
          }),
        }
      : { value: '–', hint: t('tiles.noCalls') };

  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      <AdminKpi icon={<Radio />} label={t('tiles.stun')} {...server('stun')} />
      <AdminKpi icon={<Waypoints />} label={t('tiles.turn')} {...server('turn')} />
      <AdminKpi icon={<Phone />} label={t('tiles.today')} {...calls(status.calls?.today)} />
      <AdminKpi icon={<CalendarDays />} label={t('tiles.week')} {...calls(status.calls?.week)} />
    </div>
  );
};
