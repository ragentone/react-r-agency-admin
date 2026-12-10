import { useGraphQl } from '@core/mesh';

type GraphQlClient = ReturnType<typeof useGraphQl>;
export type QueryDocument = Parameters<GraphQlClient['query']>[0]['query'];
export type MutationDocument = Parameters<GraphQlClient['mutate']>[0]['mutation'];

export const toError = (err: unknown) => (err instanceof Error ? err : new Error(String(err)));

export type ErrorKeys = ReadonlyArray<readonly [needle: string, key: string]>;

/**
 * Known backend errors → translation keys (`admin:error.*`).
 * Order matters: `admin_role_protected_self` before `admin_role_protected`.
 */
const ERROR_KEYS: ErrorKeys = [
  ['admin_role_protected_self', 'error.protectedSelf'],
  ['admin_role_protected', 'error.protected'],
  ['admin_role_exists', 'error.exists'],
  ['admin_role_missing', 'error.missing'],
  ['admin_role_unknown', 'error.roleUnknown'],
  ['admin_role_not_assignable', 'error.roleNotAssignable'],
  ['admin_role_invalid', 'error.invalid'],
  ['user_update_role_not_allowed', 'error.superUser'],
  ['user_not_exists', 'error.userMissing'],
  ['not_authorized', 'error.notAuthorized'],
  ['admin_delete_self', 'error.deleteSelf'],
  ['admin_delete_super', 'error.deleteSuper'],
  ['admin_delete_not_admin', 'error.deleteNotAdmin'],
  ['admin_force_delete_self', 'error.forceDeleteSelf'],
  ['admin_force_delete_super', 'error.forceDeleteSuper'],
  // New admin account
  ['alias_invalid', 'error.aliasInvalid'],
  ['email_invalid', 'error.emailInvalid'],
  ['alias_exists', 'error.aliasExists'],
  ['email_exists', 'error.emailExists'],
  ['pwned_password', 'error.passwordPwned'],
  ['weak_password', 'error.passwordWeak'],
];

export const errorKey = (
  errors: unknown,
  fallback = 'error.save',
  keys: ErrorKeys = ERROR_KEYS
): string => {
  const text = errors instanceof Error ? errors.message : JSON.stringify(errors ?? '');
  return keys.find(([needle]) => text.includes(needle))?.[1] ?? fallback;
};
