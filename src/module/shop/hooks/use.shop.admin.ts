import { useCallback, useEffect, useState } from 'react';

import { ShopAdminApi } from '../api';
import type {
  IShopNumberValues,
  IShopOverview,
  IShopResult,
  IShopSettings,
  IShopTaxValues,
  ShopNumberKey,
} from '../types';

/** State of `/admin/shop`: loads everything once and keeps it in sync after saves. */
export const useShopAdmin = () => {
  const [data, setData] = useState<IShopOverview | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  // A retry starts a new load; the effect owns its result.
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let cancelled = false;
    void ShopAdminApi.overview().then(result => {
      if (cancelled) return;
      setError(result.ok ? null : (result.error ?? 'error.unknown'));
      if (result.data) setData(result.data);
    });
    return () => {
      cancelled = true;
    };
  }, [tick]);

  const retry = useCallback(() => {
    setError(null);
    setTick(value => value + 1);
  }, []);

  const apply = async <T>(
    request: Promise<IShopResult<T>>,
    merge: (previous: IShopOverview, value: T) => IShopOverview
  ) => {
    setSaving(true);
    const result = await request;
    setSaving(false);
    if (result.ok && result.data !== undefined) {
      const value = result.data;
      setData(previous => (previous ? merge(previous, value) : previous));
    }
    return result;
  };

  const saveSettings = (values: IShopSettings) =>
    apply(ShopAdminApi.saveSettings(values), (prev, settings) => ({ ...prev, settings }));
  const saveTax = (id: string | null, values: IShopTaxValues) =>
    apply(ShopAdminApi.saveTax(id, values), (prev, taxRates) => ({ ...prev, taxRates }));
  const deleteTax = (id: string) =>
    apply(ShopAdminApi.deleteTax(id), (prev, taxRates) => ({ ...prev, taxRates }));
  const saveNumber = (key: ShopNumberKey, values: IShopNumberValues) =>
    apply(ShopAdminApi.saveNumber(key, values), (prev, range) => ({
      ...prev,
      numberRanges: prev.numberRanges.map(item => (item.key === range.key ? range : item)),
    }));

  return { data, error, saving, retry, saveSettings, saveTax, deleteTax, saveNumber };
};

export type ShopAdmin = ReturnType<typeof useShopAdmin>;
