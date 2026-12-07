import { useEffect, useState } from 'react';

import { ShopMailApi } from '../mail.api';
import type { IShopMailRow } from '../mail.types';

/** All customer mails with their state; `reload` fetches them again. */
export const useShopMails = () => {
  const [rows, setRows] = useState<IShopMailRow[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let cancelled = false;
    void ShopMailApi.list().then(result => {
      if (cancelled) return;
      setError(result.ok ? null : (result.error ?? 'error.unknown'));
      setRows(result.data ?? null);
    });
    return () => {
      cancelled = true;
    };
  }, [tick]);

  return { rows, error, reload: () => setTick(value => value + 1) };
};
