import { useEffect, useState } from 'react';

/** The value as it is N ms after the last change: keeps a list from reloading on every key. */
export const useDebounced = <T>(value: T, ms = 300): T => {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), ms);
    return () => clearTimeout(timer);
  }, [value, ms]);
  return debounced;
};
