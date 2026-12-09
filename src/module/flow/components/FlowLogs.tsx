import { Badge } from '@ui/shad-cn/components/badge.tsx';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { FlowApi } from '../api';
import type { IFlowLog } from '../types';

/** Latest protocol rows of a flow. */
export const FlowLogs: React.FC<{ flowId: string }> = ({ flowId }) => {
  const { t } = useTranslation('flow');
  const [logs, setLogs] = useState<IFlowLog[] | null>(null);

  useEffect(() => {
    void FlowApi.logs(flowId).then(result => setLogs(result.logs ?? []));
  }, [flowId]);

  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-sm font-medium text-muted-foreground">{t('logs.title')}</h2>
      <div className="overflow-hidden rounded-xl border border-border/50 bg-background">
        {logs?.length === 0 && (
          <p className="p-4 text-sm text-muted-foreground">{t('logs.empty')}</p>
        )}
        {logs?.map(row => (
          <div
            key={row.id}
            className="flex flex-col gap-1 border-b border-border/50 px-4 py-3 last:border-b-0"
          >
            <div className="flex items-center justify-between gap-2 text-sm">
              <span>{row.createdAt}</span>
              <Badge variant={row.result === 'failed' ? 'destructive' : 'outline'}>
                {t(`logs.${row.result}`)}
              </Badge>
            </div>
            <p className="break-words text-sm text-muted-foreground">
              {row.action} · {row.message}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
