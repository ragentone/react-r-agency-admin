import { useState } from 'react';

/**
 * State of a drawer that stays mounted while it closes, so the animation runs.
 * `run` changes with every opening: as `key` it gives the drawer a fresh state.
 */
export const useDrawer = <T>() => {
  const [state, setState] = useState<{ value: T | null; open: boolean; run: number }>({
    value: null,
    open: false,
    run: 0,
  });
  return {
    ...state,
    show: (value: T) => setState(current => ({ value, open: true, run: current.run + 1 })),
    hide: () => setState(current => ({ ...current, open: false })),
  };
};
