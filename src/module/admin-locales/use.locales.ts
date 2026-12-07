import { useCallback, useEffect, useState } from 'react';

import { LocaleAdminApi } from './api';
import type { ILocaleItem } from './types';

/** All languages for the admin page; `reload` after every change. */
export const useLocales = () => {
  const [locales, setLocales] = useState<ILocaleItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  // Counter: a retry or a reload starts a new load, the effect re-runs and owns the result.
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let cancelled = false;
    void LocaleAdminApi.list().then(result => {
      if (cancelled) return;
      setLoading(false);
      setError(!result.ok);
      if (result.ok) setLocales(result.data);
    });
    return () => {
      cancelled = true;
    };
  }, [tick]);

  const reload = useCallback(() => setTick(value => value + 1), []);
  const retry = useCallback(() => {
    setLoading(true);
    setError(false);
    setTick(value => value + 1);
  }, []);

  return { locales, loading, error, reload, retry };
};
