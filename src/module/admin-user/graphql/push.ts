import { parse } from 'graphql';

/** `admin:user` only – test notification to all devices of one user. Parsed directly (no codegen). */
export const AdminUserTestPushMutation = parse(`
  mutation AdminUserTestPush($userId: ID!, $message: String!) {
    adminUserTestPush(userId: $userId, message: $message) {
      success
      web
      app
      reason
    }
  }
`);
