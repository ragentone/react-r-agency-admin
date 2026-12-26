import { AdminButton, AdminNotice, AdminPanel } from '@ui/admin-kit';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { AdminTurnApi } from '../api';
import { ADMIN_TURN_TEST_MS } from '../const';
import { type IRelayTestResult, testRelay } from '../lib/relay-test';

const FAILED: IRelayTestResult = { ok: false, error: 'failed', ms: 0, roundTrip: null };

/** Real connection from this browser, only over the TURN server. */
export const TurnTest: React.FC = () => {
  const { t } = useTranslation('admin-turn');
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<IRelayTestResult | null>(null);

  const run = async () => {
    setRunning(true);
    setResult(null);
    const { iceServers } = await AdminTurnApi.ice();
    setResult(iceServers ? await testRelay(iceServers, ADMIN_TURN_TEST_MS) : FAILED);
    setRunning(false);
  };

  return (
    <AdminPanel title={t('test.title')}>
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-body text-muted-foreground">{t('test.text')}</p>
          <AdminButton className="shrink-0" loading={running} onClick={() => void run()}>
            {t('test.start')}
          </AdminButton>
        </div>
        {result && (
          <AdminNotice
            tone={result.ok ? 'success' : 'error'}
            title={t(result.ok ? 'test.ok' : 'test.bad')}
            description={
              result.ok
                ? t('test.okText', { ms: result.ms, roundTrip: result.roundTrip ?? 0 })
                : t(`test.errors.${result.error}`)
            }
          />
        )}
      </div>
    </AdminPanel>
  );
};
