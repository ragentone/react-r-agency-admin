import { create } from 'zustand';

interface IMenuSettingsStore {
  /** Settings drawer (language, theme, app update …) open. */
  open: boolean;
  setOpen: (open: boolean) => void;
}

export const useMenuSettingsStore = create<IMenuSettingsStore>(set => ({
  open: false,
  setOpen: open => set({ open }),
}));

/** Opens the settings drawer – also outside of React (menu row "Settings"). */
export const openMenuSettings = () => useMenuSettingsStore.getState().setOpen(true);
