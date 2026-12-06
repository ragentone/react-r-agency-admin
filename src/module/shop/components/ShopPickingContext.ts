import { createContext } from 'react';

/**
 * The Mediathek picker is a drawer inside the article drawer. While it is open the article
 * drawer is locked, so clicks inside the picker don't close the article.
 */
export const ShopPickingContext = createContext<(picking: boolean) => void>(() => undefined);
