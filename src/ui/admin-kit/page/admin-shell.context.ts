import { createContext, type ReactNode, useContext } from 'react';

/**
 * What the app shell hands to `AdminPage`: global controls for the header (menu, avatar,
 * notifications …).
 * The kit knows nothing about the app: the layout provides it, without it the header is plain.
 */
export interface IAdminShell {
  /** Left edge of the header (menu, avatar). */
  leading?: ReactNode;
  /** Right edge of the header, after the page actions (notifications, settings …). */
  trailing?: ReactNode;
  /** Default for the back arrow: browser back, or home when there is no history. */
  back?: () => void;
}

export const AdminShellContext = createContext<IAdminShell>({});

export const useAdminShell = () => useContext(AdminShellContext);
