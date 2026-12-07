import { Badge } from '@ui/shad-cn/components/badge.tsx';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { ShopFlowApi } from '../flow.api';
import type { IShopFlowLog } from '../flow.types';

/** The latest runs of a flow: which step ran, failed or did not match. */
export const ShopFlowLogs: React.FC<{ flowId: string }> = ({ flowId }) => {
  const { t, i18n } = useTranslation('shop');
  const [logs, setLogs] = useState<IShopFlowLog[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    void ShopFlowApi.logs(flowId).then(result => {
      if (!cancelled) setLogs(result.data ?? []);
    });
    return () => {
      cancelled = true;
    };
  }, [flowId]);

  if (!logs) return null;
  if (logs.length === 0) return <p className="text-sm text-muted-foreground">{t('flows.logs.empty')}</p>;

  return (
    <ul className="flex flex-col divide-y divide-border/50 rounded-lg border border-border/50">
      {logs.map(log => (
        <li key={log.id} className="flex flex-col gap-1 px-3 py-2">
          <div className="flex items-center justify-between gap-3">
            <span className="font-bold">
              {log.action === 'condition' ? t('flows.logs.condition') : t(`flows.actionType.${log.action}`, { defaultValue: log.action })}
            </span>
            <Badge variant="outline" className="border-border/50">
              {t(`flows.logs.result.${log.result}`)}
            </Badge>
          </div>
          <span className="text-xs text-muted-foreground tabular-nums">
            {log.number ? `${log.number} · ` : ''}
            {new Date(log.createdAt).toLocaleString(i18n.language)}
            {log.message ? ` · ${log.message}` : ''}
          </span>
        </li>
      ))}
    </ul>
  );
};
