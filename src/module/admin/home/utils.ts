import type { SystemTab } from '@module/admin-system/types';

import { ADMIN_SYSTEM_VIEW_KEY } from '../const';

export const rememberSystemTab = (tab: SystemTab) => {
  try {
    localStorage.setItem(ADMIN_SYSTEM_VIEW_KEY, tab);
  } catch {
    // per-device convenience only
  }
};
