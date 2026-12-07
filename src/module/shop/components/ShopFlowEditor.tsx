import { useNavigate } from '@tanstack/react-router';
import { Button } from '@ui/shad-cn/components/button.tsx';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { adminShopFlowPath } from '../const';
import { ShopFlowApi } from '../flow.api';
import {
  FLOW_EVENT_VALUES,
  type IShopFlowDraft,
  type IShopFlowStep,
  type ShopFlowEvent,
  stepFits,
} from '../flow.types';
import { ShopFlowLogs } from './ShopFlowLogs';
import { ShopFlowStepCard } from './ShopFlowStepCard';
import { ShopFlowTrigger } from './ShopFlowTrigger';
import { ShopLoadState } from './ShopLoadState';

const EMPTY: IShopFlowDraft = {
  name: '',
  event: 'request.created',
  active: true,
  steps: [{ kind: 'action', type: 'mailCustomer', title: '', value: '' }],
};

/** Vertical editor (Shopware style): trigger, then conditions, then actions. `new` creates a flow. */
export const ShopFlowEditor: React.FC<{ flowId: string }> = ({ flowId }) => {
  const { t } = useTranslation('shop');
  const navigate = useNavigate();
  const isNew = flowId === 'new';
  const [draft, setDraft] = useState<IShopFlowDraft | null>(isNew ? EMPTY : null);
  const [error, setError] = useState<string | null>(null);
  const [tick, setTick] = useState(0);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isNew) return;
    let cancelled = false;
    void ShopFlowApi.get(flowId).then(result => {
      if (cancelled) return;
      setError(result.ok ? null : (result.error ?? 'error.unknown'));
      const flow = result.data;
      if (flow)
        setDraft({
          name: flow.name,
          event: flow.event as ShopFlowEvent,
          active: flow.active,
          steps: flow.steps,
        });
    });
    return () => {
      cancelled = true;
    };
  }, [flowId, isNew, tick]);

  const patch = (next: Partial<IShopFlowDraft>) =>
    setDraft(current => (current ? { ...current, ...next } : current));

  const changeEvent = (event: ShopFlowEvent) =>
    setDraft(current =>
      current
        ? { ...current, event, steps: current.steps.filter(step => stepFits(event, step)) }
        : current
    );

  const setStep = (index: number, next: Partial<IShopFlowStep>) =>
    setDraft(current =>
      current
        ? {
            ...current,
            steps: current.steps.map((step, position) =>
              position === index ? { ...step, ...next } : step
            ),
          }
        : current
    );

  const removeStep = (index: number) =>
    setDraft(current =>
      current
        ? { ...current, steps: current.steps.filter((_, position) => position !== index) }
        : current
    );

  /** Conditions stay above the actions. */
  const addStep = (step: IShopFlowStep) =>
    setDraft(current => {
      if (!current) return current;
      const conditions = current.steps.filter(item => item.kind === 'condition');
      const actions = current.steps.filter(item => item.kind === 'action');
      return {
        ...current,
        steps:
          step.kind === 'condition'
            ? [...conditions, step, ...actions]
            : [...conditions, ...actions, step],
      };
    });

  const save = async () => {
    if (!draft) return;
    setSaving(true);
    const result = await ShopFlowApi.save(isNew ? null : flowId, draft);
    setSaving(false);
    if (!result.ok) {
      toast.error(t(result.error ?? 'error.unknown'));
      return;
    }
    toast.success(t('flows.saved'));
    if (isNew && result.data?.id)
      void navigate({ to: adminShopFlowPath(result.data.id), replace: true });
  };

  if (!draft) return <ShopLoadState error={error} onRetry={() => setTick(value => value + 1)} />;

  const indexed = draft.steps.map((step, index) => ({ step, index }));
  const conditions = indexed.filter(({ step }) => step.kind === 'condition');
  const actions = indexed.filter(({ step }) => step.kind === 'action');
  const firstValue = FLOW_EVENT_VALUES[draft.event]?.[0] ?? '';

  return (
    <div className="flex flex-col gap-4">
      <ShopFlowTrigger draft={draft} onChange={patch} onEvent={changeEvent} />
      <Section title={t('flows.conditions.title')} hint={t('flows.conditions.hint')}>
        {conditions.length === 0 && (
          <p className="text-muted-foreground">{t('flows.conditions.empty')}</p>
        )}
        {conditions.map(({ step, index }) => (
          <ShopFlowStepCard
            key={index}
            event={draft.event}
            step={step}
            onChange={next => setStep(index, next)}
            onRemove={() => removeStep(index)}
          />
        ))}
        {FLOW_EVENT_VALUES[draft.event] !== null && (
          <Button
            variant="outline"
            className="self-start border-border/50"
            onClick={() =>
              addStep({ kind: 'condition', type: 'equals', title: '', value: firstValue })
            }
          >
            {t('flows.addCondition')}
          </Button>
        )}
      </Section>
      <Section title={t('flows.actions.title')} hint={t('flows.actions.hint')}>
        {actions.map(({ step, index }) => (
          <ShopFlowStepCard
            key={index}
            event={draft.event}
            step={step}
            onChange={next => setStep(index, next)}
            onRemove={() => removeStep(index)}
          />
        ))}
        <Button
          variant="outline"
          className="self-start border-border/50"
          onClick={() => addStep({ kind: 'action', type: 'mailCustomer', title: '', value: '' })}
        >
          {t('flows.addAction')}
        </Button>
      </Section>
      {!isNew && (
        <Section title={t('flows.logs.title')} hint={t('flows.logs.hint')}>
          <ShopFlowLogs flowId={flowId} />
        </Section>
      )}
      <div className="flex">
        <Button
          onClick={save}
          disabled={saving || !draft.name.trim() || actions.length === 0}
          isLoading={saving}
        >
          {t('flows.save')}
        </Button>
      </div>
    </div>
  );
};

const Section: React.FC<{ title: string; hint: string; children: React.ReactNode }> = ({
  title,
  hint,
  children,
}) => (
  <section className="flex flex-col gap-3 rounded-xl border border-border/50 bg-card p-4">
    <div>
      <h3 className="font-bold">{title}</h3>
      <p className="text-sm text-muted-foreground">{hint}</p>
    </div>
    {children}
  </section>
);
