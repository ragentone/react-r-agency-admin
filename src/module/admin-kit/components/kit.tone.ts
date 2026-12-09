import type { AdminTone } from '@ui/admin-kit';

import type { KitStatus } from './kit.demo.data';

/** One map per module: status -> colour. The label is translated where it is shown. */
export const KIT_TONE: Record<KitStatus, AdminTone> = {
  active: 'success',
  pending: 'warning',
  blocked: 'error',
};
