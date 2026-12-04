import type { IShopItemSummary } from './item.types';

/** Fired after a search hit is chosen; an open articles page takes the hit at once. */
export const SHOP_JUMP_EVENT = 'shop-admin-jump';
const KEY = 'shop-admin-jump-item';

/** Keeps the hit until the articles page has mounted (sessionStorage survives the navigation). */
export const setItemJump = (item: IShopItemSummary) => {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(item));
  } catch {
    // Private mode: the hit is simply not opened.
  }
};

export const readItemJump = (): IShopItemSummary | null => {
  try {
    const raw = sessionStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as IShopItemSummary) : null;
  } catch {
    return null;
  }
};

export const clearItemJump = () => {
  try {
    sessionStorage.removeItem(KEY);
  } catch {
    // Nothing to clear.
  }
};

/** Stores the article, fires the event and navigates: an open articles page opens it at once. */
export const openItemJump = (item: IShopItemSummary, navigateTo: () => void) => {
  setItemJump(item);
  window.dispatchEvent(new Event(SHOP_JUMP_EVENT));
  navigateTo();
};
