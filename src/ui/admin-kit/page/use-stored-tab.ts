import { useCallback, useState } from 'react';

/** Active tab, optionally remembered per device. An unknown stored value falls back. */
export const useStoredTab = (
  values: string[],
  fallback: string,
  storageKey?: string
): readonly [string, (next: string) => void] => {
  const [tab, setTab] = useState(() => {
    if (!storageKey) return fallback;
    try {
      const stored = localStorage.getItem(storageKey);
      return stored && values.includes(stored) ? stored : fallback;
    } catch {
      return fallback;
    }
  });

  const change = useCallback(
    (next: string) => {
      setTab(next);
      if (!storageKey) return;
      try {
        localStorage.setItem(storageKey, next);
      } catch {
        // per-device convenience only
      }
    },
    [storageKey]
  );

  return [tab, change] as const;
};
