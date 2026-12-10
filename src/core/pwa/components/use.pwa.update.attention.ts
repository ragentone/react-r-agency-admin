import { useContext } from 'react';

import { PwaContext } from './pwa.context.ts';

/** A new app version is waiting: marks the menu row "Settings". */
export const usePwaUpdateAttention = () => Boolean(useContext(PwaContext)?.needRefresh);
