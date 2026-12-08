import { useCallback, useEffect, useState } from 'react';

import { LegalPageAdminApi } from './api';
import type { ILegalPageItem } from './types';

/** All legal pages for the admin area; `reload` after every change. */
export const useLegalPages = () => {
  const [pages, setPages] = useState<ILegalPageItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  // Counter: a retry or a reload starts a new load, the effect re-runs and owns the result.
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let cancelled = false;
    void LegalPageAdminApi.list().then(result => {
      if (cancelled) return;
      setLoading(false);
      setError(!result.ok);
      if (result.ok) setPages(result.data);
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

  return { pages, loading, error, reload, retry };
};
