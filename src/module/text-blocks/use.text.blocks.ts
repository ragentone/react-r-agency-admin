import { useCallback, useEffect, useState } from 'react';

import { TextBlockAdminApi } from './api';
import type { ITextBlockItem } from './types';

/** All text blocks for the admin page; `reload` after every change. */
export const useTextBlocks = () => {
  const [blocks, setBlocks] = useState<ITextBlockItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  // Counter: a retry or a reload starts a new load, the effect re-runs and owns the result.
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let cancelled = false;
    void TextBlockAdminApi.list().then(result => {
      if (cancelled) return;
      setLoading(false);
      setError(!result.ok);
      if (result.ok) setBlocks(result.data);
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

  return { blocks, loading, error, reload, retry };
};
