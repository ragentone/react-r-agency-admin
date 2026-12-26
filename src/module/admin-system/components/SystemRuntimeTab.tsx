import { Badge } from '@ui/shad-cn/components/badge.tsx';
import { Button } from '@ui/shad-cn/components/button.tsx';
import { Item, ItemContent, ItemDescription, ItemTitle } from '@ui/shad-cn/components/item.tsx';
import { Loader2, RotateCw } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useRuntimeRestart } from './use.runtime.restart';
import { SystemRestartConfirm } from './SystemRestartConfirm';

/** Tab "Runtime": the running server and its restart. */
export const SystemRuntimeTab: React.FC = () => {
  const { t, i18n } = useTranslation('admin-system');
  const { status, restarting, restart } = useRuntimeRestart();
  const [asking, setAsking] = useState(false);

  const rows = status
    ? [
        ['mode', t(`system.runtime.modes.${status.mode}`)],
        ['startedAt', new Date(status.startedAt).toLocaleString(i18n.language)],
        ['node', status.node],
        ['memory', `${Math.round(status.memory / 1024 / 1024)} MB`],
      ]
    : [];

  return (
    <div className="flex flex-col gap-4 px-4 py-4">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-title font-bold">{t('system.runtime.title')}</h3>
        <Badge variant="outline" className="border-border/50" aria-live="polite">
          {restarting && <Loader2 className="size-3 animate-spin" />}
          {t(`system.runtime.state.${restarting ? 'restarting' : status ? 'online' : 'offline'}`)}
        </Badge>
      </div>

      {rows.length > 0 && (
        <ul className="rounded-xl border border-border/50">
          {rows.map(([key, value]) => (
            <li key={key} className="border-b border-border/50 last:border-b-0">
              <Item>
                <ItemContent>
                  <ItemDescription>{t(`system.runtime.${key}`)}</ItemDescription>
                  <ItemTitle>{value}</ItemTitle>
                </ItemContent>
              </Item>
            </li>
          ))}
        </ul>
      )}

      {status && !status.supervisor && (
        <p className="text-caption text-muted-foreground">{t('system.runtime.unsupervised')}</p>
      )}

      <Button
        size="xl"
        className="w-full sm:w-auto sm:self-start"
        disabled={restarting || !status?.supervisor}
        onClick={() => setAsking(true)}
      >
        <RotateCw className={restarting ? 'size-4 animate-spin' : 'size-4'} />
        {t(restarting ? 'system.runtime.state.restarting' : 'system.runtime.restart')}
      </Button>

      <SystemRestartConfirm
        open={asking}
        onClose={() => setAsking(false)}
        onConfirm={() => void restart()}
      />
    </div>
  );
};
