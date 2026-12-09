import { graphql } from '@generated/graphql';
import { parse } from 'graphql';

/** `admin:user` only – alias / e-mail / id, empty term → newest users (without the admin). */
export const AdminUserSearchQuery = graphql(`
  query AdminUserSearch($term: String, $limit: Int, $offset: Int) {
    adminUserSearch(term: $term, limit: $limit, offset: $offset) {
      success
      total
      users
    }
  }
`);

/** `admin:user` only – one user, also the admin himself (`self: true`). */
export const AdminUserGetQuery = graphql(`
  query AdminUserGet($userId: ID!) {
    adminUserGet(userId: $userId) {
      success
      user
    }
  }
`);

/** `admin:user` only – `add` / `remove` `role` or `change` `role` → `to`. */
export const AdminRoleUpdateMutation = graphql(`
  mutation AdminRoleUpdate($userId: ID!, $action: String!, $role: String!, $to: String) {
    adminRoleUpdate(userId: $userId, action: $action, role: $role, to: $to) {
      success
      user
    }
  }
`);

/**
 * `admin:user` only – roles registered in the runtime (`definitions` with texts per language,
 * `groups`) + every role still in use (`roles`). Parsed directly: new fields codegen may not know.
 */
export const AdminRoleListQuery = parse(`
  query AdminRoleList {
    adminRoleList {
      success
      roles
      definitions
      groups
    }
  }
`);

/** `admin:user` only – several roles at once (all or nothing). */
export const AdminRoleAddMutation = parse(`
  mutation AdminRoleAdd($userId: ID!, $roles: JSON!) {
    adminRoleAdd(userId: $userId, roles: $roles) {
      success
      user
    }
  }
`);

/** `admin:user` only – new admin account (alias, e-mail, password). */
export const AdminUserCreateMutation = parse(`
  mutation AdminUserCreate($alias: String!, $email: String!, $password: String!, $confirmed: Boolean) {
    adminUserCreate(alias: $alias, email: $email, password: $password, confirmed: $confirmed) {
      success
      user
    }
  }
`);

/** `super:admin:user` only – every admin account, paged (infinite scroll). */
export const AdminAdminListQuery = parse(`
  query AdminAdminList($limit: Int, $offset: Int) {
    adminAdminList(limit: $limit, offset: $offset) {
      success
      total
      users
    }
  }
`);

/** `super:admin:user` only – delete an admin (signed out everywhere at once). */
export const AdminAdminDeleteMutation = parse(`
  mutation AdminAdminDelete($userId: ID!) {
    adminAdminDelete(userId: $userId) {
      success
    }
  }
`);

/** `super:admin:user` only – force delete any user (not a super user, not yourself). */
export const AdminUserForceDeleteMutation = parse(`
  mutation AdminUserForceDelete($userId: ID!) {
    adminUserForceDelete(userId: $userId) {
      success
    }
  }
`);

/** `admin:user` only – roles a new account gets (`registrationRoles`). */
export const RegistrationRolesQuery = parse(`
  query RegistrationRoles {
    configRegistrationRoles {
      success
      roles
    }
  }
`);

/** `admin:user` only – stores the roles a new account gets (`registrationRolesSet`). */
export const RegistrationRolesSetMutation = parse(`
  mutation RegistrationRolesSet($roles: JSON) {
    configRegistrationRolesSet(roles: $roles) {
      success
      roles
      invalid
    }
  }
`);
