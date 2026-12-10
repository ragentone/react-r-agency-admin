import { useMenuSettingsStore } from '../settings.store.ts';
import { MenuSettingsDrawer } from './MenuSettingsDrawer.tsx';

/** Mounts the settings drawer once in the layout; the menu row "Settings" opens it. */
const MenuSettingsDrawerHost = () => {
  const open = useMenuSettingsStore(state => state.open);
  const setOpen = useMenuSettingsStore(state => state.setOpen);
  return <MenuSettingsDrawer open={open} onOpenChange={setOpen} />;
};

export { MenuSettingsDrawerHost };
