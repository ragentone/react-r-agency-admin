export type AdminRoleAction = 'add' | 'remove' | 'change';

/** User as sent by the backend (`IAdminUserItem`). */
export interface IAdminUser {
  id: string;
  alias: string;
  email: string;
  avatarUrl: string | null;
  /** Active roles, sorted. */
  roles: string[];
  /** Can't be removed / changed for this user. */
  protectedRoles: string[];
  superUser: boolean;
  /** The signed-in admin. */
  self: boolean;
  /** Super user of somebody else – read only. */
  locked: boolean;
  active: boolean;
  blocked: boolean;
  lastLogin: string | null;
}

/** Result of a role change – `error` is a key of the `admin` namespace. */
export interface IAdminRoleResult {
  ok: boolean;
  user?: IAdminUser;
  error?: string;
}

export type AdminRoleUpdate =
  /** Several roles at once (`adminRoleAdd`, all or nothing). */
  | { action: 'add'; roles: string[] }
  | { action: 'remove'; role: string }
  | { action: 'change'; role: string; to: string };
