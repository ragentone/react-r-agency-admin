import { useEffect, useState } from 'react';

/**
 * `false` on the first render, afterwards `open`. Base UI skips the enter animation of a popup
 * that mounts already open (`key` remount, `{value && <Drawer open />}`, route drawers) –
 * opening one render later gives it the normal closed → open transition.
 */
export function useEnterOnMount(open: boolean): boolean {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const frame = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(frame);
  }, []);
  return mounted && open;
}
