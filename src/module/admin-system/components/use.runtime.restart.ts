import { withSudo } from '@core/security';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { SystemApi } from '../api';
import type { ISystemRuntimeStatus } from '../types';

const POLL_MS = 2000;
/** A development restart compiles first. */
const GIVE_UP_MS = 5 * 60 * 1000;
const ANSWER_MS = 4000;

const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

/** `null` while the server is away; a request into a closed connection may never answer. */
const readStatus = (): Promise<ISystemRuntimeStatus | null> =>
  Promise.race([
    SystemApi.runtimeStatus().then(result => result.status ?? null),
    wait(ANSWER_MS).then(() => null),
  ]);

/** Status of the server, and a restart that waits until a new process answers. */
export const useRuntimeRestart = () => {
  const { t } = useTranslation('admin-system');
  const [status, setStatus] = useState<ISystemRuntimeStatus | null>(null);
  const [restarting, setRestarting] = useState(false);
  const alive = useRef(true);

  useEffect(() => {
    alive.current = true;
    void readStatus().then(next => alive.current && setStatus(next));
    return () => {
      alive.current = false;
    };
  }, []);

  const restart = useCallback(async () => {
    const before = status?.bootId;
    const result = await withSudo(() => SystemApi.runtimeRestart());
    if (result.error === 'sudo_required') return;
    if (!result.success) {
      const reason = ['running', 'not_supervised'].includes(result.error ?? '')
        ? result.error
        : 'unknown';
      toast.error(t(`system.runtime.error.${reason}`));
      return;
    }
    setRestarting(true);
    const end = Date.now() + GIVE_UP_MS;
    while (alive.current && Date.now() < end) {
      await wait(POLL_MS);
      const next = await readStatus();
      if (next && next.bootId !== before) {
        if (!alive.current) return;
        setStatus(next);
        setRestarting(false);
        toast.success(t('system.runtime.done'));
        return;
      }
    }
    if (!alive.current) return;
    setRestarting(false);
    setStatus(null);
    toast.error(t('system.runtime.error.timeout'));
  }, [status, t]);

  return { status, restarting, restart };
};
