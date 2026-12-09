import { AdminPage } from '@module/admin/ui/AdminPage';
import { useNavigate } from '@tanstack/react-router';
import { Badge } from '@ui/shad-cn/components/badge.tsx';
import { Button } from '@ui/shad-cn/components/button.tsx';
import { Skeleton } from '@ui/shad-cn/components/skeleton.tsx';
import { Plus } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { FlowApi } from '../api';
import { flowPath } from '../const';
import { useFlowTriggers } from '../hooks/use-flow-triggers';
import type { IFlowRow } from '../types';
import { triggerLabel } from '../utils';

/** Flow list: create, open, see status. A flow whose trigger is no longer registered is marked. */
export const FlowArea: React.FC = () => {
  const { t, i18n } = useTranslation('flow');
  const navigate = useNavigate();
  const { triggers, loaded } = useFlowTriggers();
  const [rows, setRows] = useState<IFlowRow[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    void FlowApi.list().then(result => {
      setFailed(!result.success);
      setRows(result.flows ?? []);
    });
  }, []);

  if (!rows && !failed) return <Skeleton className="h-48 rounded-xl" />;

  return (
    <AdminPage>
      <div className="flex justify-end">
        <Button className="border-border/50" onClick={() => void navigate({ to: flowPath('new') })}>
          <Plus />
          {t('new')}
        </Button>
      </div>

      {failed && <p className="text-sm text-destructive">{t('error.load')}</p>}

      <div className="overflow-hidden rounded-xl border border-border/50 bg-background">
        {rows?.length === 0 && (
          <div className="p-6 text-center">
            <p className="font-medium">{t('empty.title')}</p>
            <p className="text-sm text-muted-foreground">{t('empty.text')}</p>
          </div>
        )}
        {rows?.map(row => {
          const trigger = triggers.find(item => item.event === row.event);
          const missing = loaded && !trigger;
          return (
            <button
              key={row.id}
              type="button"
              className="flex w-full items-center justify-between gap-3 border-b border-border/50 px-4 py-3 text-left last:border-b-0 hover:bg-muted/50"
              onClick={() => void navigate({ to: flowPath(row.id) })}
            >
              <span className="min-w-0">
                <span className="block truncate font-medium">{row.name}</span>
                <span
                  className={
                    missing
                      ? 'block text-sm text-destructive'
                      : 'block text-sm text-muted-foreground'
                  }
                >
                  {missing
                    ? t('list.triggerMissing')
                    : `${triggerLabel(trigger, i18n.language)} · ${t('steps', { count: row.stepCount })}`}
                </span>
              </span>
              <Badge variant={row.active ? 'default' : 'outline'}>
                {row.active ? t('active') : t('inactive')}
              </Badge>
            </button>
          );
        })}
      </div>
    </AdminPage>
  );
};
