import { useStatsQuery } from '../../admin/stats/hooks/use.stats.query';
import { AdminTurnApi } from '../api';
import { ADMIN_TURN_POLL_MS } from '../const';

/** Status of the STUN / TURN servers, reloaded while the page is visible. */
export const useTurn = () =>
  useStatsQuery(
    () => AdminTurnApi.status(),
    result => result.status,
    'turn-status',
    ADMIN_TURN_POLL_MS
  );
