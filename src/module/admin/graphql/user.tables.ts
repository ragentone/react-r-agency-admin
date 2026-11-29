import { parse } from 'graphql';

/*
 * Dynamic user tables: on/off and the limit per user. Backend: runtime shared/user-table
 * (`userTablesSettingsGet`, `userTablesSettingsSet` – admin only).
 */
export const UserTablesSettingsQuery = parse(`
  query UserTablesSettings($input: JSON) {
    userTablesSettingsGet(input: $input) { success error data }
  }
`);

export const UserTablesSettingsSetMutation = parse(`
  mutation UserTablesSettingsSet($input: JSON) {
    userTablesSettingsSet(input: $input) { success error data }
  }
`);
