import { createContext, type ReactNode, useContext } from 'react';

/**
 * What the app shell hands to `AdminPage`: global controls for the header (menu, avatar,
 * notifications …) and a way to take over the bottom edge (the app dock steps aside).
 * The kit knows nothing about the app: the layout provides it, without it the header is plain.
 */
export interface IAdminShell {
  /** Left edge of the header (menu, avatar). */
  leading?: ReactNode;
  /** Right edge of the header, after the page actions (notifications, settings …). */
  trailing?: ReactNode;
  /** Default for the back arrow: browser back, or home when there is no history. */
  back?: () => void;
  /** Called while a page with its own fixed footer is open; returns the release function. */
  claim?: () => () => void;
}

export const AdminShellContext = createContext<IAdminShell>({});

export const useAdminShell = () => useContext(AdminShellContext);
