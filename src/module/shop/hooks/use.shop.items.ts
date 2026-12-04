import { useCallback, useEffect, useRef, useState } from 'react';

import { ShopItemApi } from '../item.api';
import type { IShopItemFilter, IShopItemSummary } from '../item.types';

/** Article list with search, filters and "load more". */
export const useShopItems = () => {
  const [filter, setFilter] = useState<IShopItemFilter>({ search: '', type: null, active: null });
  const [page, setPage] = useState<{ items: IShopItemSummary[]; total: number } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [tick, setTick] = useState(0);
  // Only the newest request may write.
  const latest = useRef(0);

  const load = useCallback(
    async (offset: number) => {
      const request = ++latest.current;
      const result = await ShopItemApi.list(filter, offset);
      if (request !== latest.current) return;
      setBusy(false);
      setError(result.ok ? null : (result.error ?? 'error.unknown'));
      const next = result.data;
      if (!next) return;
      setPage(previous =>
        offset && previous ? { ...next, items: [...previous.items, ...next.items] } : next
      );
    },
    [filter]
  );

  useEffect(() => {
    const timer = window.setTimeout(() => void load(0), filter.search ? 300 : 0);
    return () => window.clearTimeout(timer);
  }, [load, filter.search, tick]);

  return {
    filter,
    page,
    error,
    busy,
    change: (patch: Partial<IShopItemFilter>) => setFilter(prev => ({ ...prev, ...patch })),
    reload: () => {
      setError(null);
      setTick(value => value + 1);
    },
    more: () => {
      setBusy(true);
      void load(page?.items.length ?? 0);
    },
  };
};

export type ShopItems = ReturnType<typeof useShopItems>;
