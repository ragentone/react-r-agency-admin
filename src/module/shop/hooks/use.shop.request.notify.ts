import { useCallback, useEffect, useState } from 'react';

import { ShopRequestApi } from '../request.api';
import type { IShopRequestNotify } from '../request.types';

/** Owner channels of new requests: load, then save each switch at once. */
export const useShopRequestNotify = () => {
  const [settings, setSettings] = useState<IShopRequestNotify | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let cancelled = false;
    void ShopRequestApi.notifyGet().then(result => {
      if (cancelled) return;
      setError(result.ok ? null : (result.error ?? 'error.unknown'));
      setSettings(result.data ?? null);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const change = useCallback(
    async (key: keyof IShopRequestNotify, value: boolean) => {
      if (!settings) return;
      const next = { ...settings, [key]: value };
      setSettings(next);
      setSaving(true);
      const result = await ShopRequestApi.notifySave(next);
      setSaving(false);
      if (result.data) setSettings(result.data);
      else setError(result.error ?? 'error.unknown');
    },
    [settings]
  );

  return { settings, error, saving, change };
};
