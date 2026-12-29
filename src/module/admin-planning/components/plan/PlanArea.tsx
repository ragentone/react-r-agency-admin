import { AdminLoadState, AdminTabsBar } from '@ui/admin-kit';
import { Input } from '@ui/shad-cn/components/input.tsx';
import { Tabs } from '@ui/shad-cn/components/tabs.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { PLAN_NOW_MAX } from '../../const';
import { useDrawer } from '../../hooks/use-drawer';
import { usePlan } from '../../hooks/use-plan';
import { STAGE_ICONS } from '../../icons';
import { PLAN_STAGES } from '../../types';
import { EmptyState } from '../EmptyState';
import { PlanDrawer } from './PlanDrawer';
import { PlanRow } from './PlanRow';

const VIEWS = [...PLAN_STAGES, 'deploy'] as const;

/** Planning: stages, quick capture and „before the deploy“. */
export const PlanArea: React.FC = () => {
  const { t } = useTranslation('admin-planning');
  const { items, failed, reload, save, remove } = usePlan();
  const [view, setView] = useState<string>('now');
  const [title, setTitle] = useState('');
  const detail = useDrawer<string>();
  const of = (key: string) =>
    (items ?? []).filter(item =>
      key === 'deploy' ? item.built && !item.deployed : item.stage === key
    );
  const rows = of(view);
  const open = items?.find(item => item.id === detail.value) ?? null;

  const add = async () => {
    if (!title.trim()) return;
    if (await save(null, { title })) {
      setTitle('');
      setView('idea');
    }
  };

  if (!items) {
    return <AdminLoadState error={failed ? t('error') : null} onRetry={() => void reload()} />;
  }

  return (
    <div className="flex flex-col gap-3">
      <Input
        size="xl"
        value={title}
        maxLength={200}
        aria-label={t('plan.quick')}
        placeholder={t('plan.quick')}
        className="border-border/50"
        onChange={event => setTitle(event.target.value)}
        onKeyDown={event => event.key === 'Enter' && void add()}
      />
      <Tabs value={view} onValueChange={setView}>
        <AdminTabsBar
          label={t('tabs.plan')}
          tabs={VIEWS.map(key => ({
            value: key,
            label: t(`stage.${key}`),
            icon: STAGE_ICONS[key],
            count: of(key).length,
          }))}
        />
      </Tabs>
      {view === 'now' && (
        <p className="text-sm text-muted-foreground">{t('plan.nowHint', { max: PLAN_NOW_MAX })}</p>
      )}
      {rows.length ? (
        <ul className="overflow-hidden rounded-xl border border-border/50">
          {rows.map(item => (
            <PlanRow
              key={item.id}
              item={item}
              deploy={view === 'deploy'}
              onOpen={() => detail.show(item.id)}
            />
          ))}
        </ul>
      ) : (
        <EmptyState icon={STAGE_ICONS[view as keyof typeof STAGE_ICONS]} title={t('plan.empty')} />
      )}
      {open && (
        <PlanDrawer
          key={detail.run}
          open={detail.open}
          item={open}
          onSave={values => save(open.id, values)}
          onRemove={() => remove(open.id)}
          onClose={detail.hide}
        />
      )}
    </div>
  );
};
