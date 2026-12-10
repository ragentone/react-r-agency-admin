import { USER_ROLE_PATTERN } from '@core/auth/roles/role.manager.ts';

/** Trimmed + lower case (the backend does the same). */
export const normalizeRole = (role: string) => role.trim().toLowerCase();

/** `scope:…:name` – same rule as the backend (`ADMIN_ROLE_PATTERN`). */
export const isValidRole = (role: string) => USER_ROLE_PATTERN.test(normalizeRole(role));

/** `timeline:moderator:user` → `['timeline', 'moderator:user']` (for the two-tone chip). */
export const splitRole = (role: string): [scope: string, name: string] => {
  const index = role.indexOf(':');
  return index < 0 ? [role, ''] : [role.slice(0, index), role.slice(index + 1)];
};

export const initials = (alias: string) =>
  alias
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map(part => part[0]?.toUpperCase() ?? '')
    .join('') || '?';
