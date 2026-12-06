import { useEffect, useState } from 'react';

/** The value as it is N ms after the last change: keeps the list from reloading on every key. */
export const useDebounced = (value: string, ms = 300) => {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), ms);
    return () => clearTimeout(timer);
  }, [value, ms]);
  return debounced;
};
