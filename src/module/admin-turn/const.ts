/** STUN / TURN server – only `admin:user` (route guard `_admin` + runtime `adminTurnStatus`). */
export const ADMIN_TURN_ROUTE = '/admin/turn';
export const ADMIN_TURN_ROLES = 'admin:user';

/** Reload interval of the status. */
export const ADMIN_TURN_POLL_MS = 30_000;

/** The connection test gives up after this time. */
export const ADMIN_TURN_TEST_MS = 12_000;
