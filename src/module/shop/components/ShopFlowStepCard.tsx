import { Button } from '@ui/shad-cn/components/button.tsx';
import { Input } from '@ui/shad-cn/components/input.tsx';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@ui/shad-cn/components/select.tsx';
import { Textarea } from '@ui/shad-cn/components/textarea.tsx';
import { Trash2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import {
  FLOW_ACTIONS,
  FLOW_EVENT_VALUES,
  FLOW_SET_STATUS,
  type IShopFlowStep,
  type ShopFlowEvent,
} from '../flow.types';

/** One condition or action of a flow. The fields depend on its kind and type. */
export const ShopFlowStepCard = ({
  event,
  step,
  onChange,
  onRemove,
}: {
  event: ShopFlowEvent;
  step: IShopFlowStep;
  onChange: (next: Partial<IShopFlowStep>) => void;
  onRemove: () => void;
}) => {
  const { t } = useTranslation('shop');
  const isCondition = step.kind === 'condition';
  const valueOptions = isCondition
    ? FLOW_EVENT_VALUES[event]
    : step.type === 'setStatus'
      ? FLOW_SET_STATUS[event]
      : null;
  const actions = FLOW_ACTIONS.filter(action => action !== 'setStatus' || FLOW_SET_STATUS[event] !== null);

  return (
    <div className="flex flex-col gap-3 rounded-lg border border-border/50 p-3">
      <div className="flex items-center gap-2">
        {isCondition ? (
          <span className="flex-1 font-bold">{t('flows.condition.equals')}</span>
        ) : (
          <Select
            value={step.type}
            onValueChange={next => {
              if (next) onChange({ type: next, value: next === 'setStatus' || step.type === 'setStatus' ? '' : step.value });
            }}
          >
            <SelectTrigger className="h-10 flex-1 border-border/50">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {actions.map(action => (
                <SelectItem key={action} value={action}>
                  {t(`flows.actionType.${action}`)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
        <Button variant="ghost" size="icon" onClick={onRemove} aria-label={t('flows.remove')} title={t('flows.remove')}>
          <Trash2 className="size-4" />
        </Button>
      </div>
      {valueOptions ? (
        <Select value={step.value} onValueChange={next => next && onChange({ value: next })}>
          <SelectTrigger className="h-10 border-border/50">
            <SelectValue placeholder={t('flows.choose')} />
          </SelectTrigger>
          <SelectContent>
            {valueOptions.map(value => (
              <SelectItem key={value} value={value}>
                {t(`flows.values.${value}`, { defaultValue: value })}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      ) : null}
      {!isCondition && step.type !== 'setStatus' ? (
        <>
          <label className="flex flex-col gap-1">
            <span className="text-muted-foreground">{t('flows.fields.title')}</span>
            <Input
              value={step.title}
              maxLength={200}
              onChange={event => onChange({ title: event.target.value })}
              className="h-10 rounded-md border-border/50"
            />
          </label>
          {step.type === 'mailCustom' ? (
            <label className="flex flex-col gap-1">
              <span className="text-muted-foreground">{t('flows.fields.recipients')}</span>
              <Input
                value={step.recipients ?? ''}
                maxLength={500}
                placeholder="name@example.de, team@example.de"
                onChange={event => onChange({ recipients: event.target.value })}
                className="h-10 rounded-md border-border/50"
              />
              <span className="text-xs text-muted-foreground">{t('flows.fields.recipientsHint')}</span>
            </label>
          ) : null}
          <label className="flex flex-col gap-1">
            <span className="text-muted-foreground">{t('flows.fields.text')}</span>
            <Textarea
              value={step.value}
              maxLength={2000}
              rows={4}
              onChange={event => onChange({ value: event.target.value })}
              className="rounded-md border-border/50"
            />
            <span className="text-xs text-muted-foreground">{t('flows.placeholders')}</span>
          </label>
        </>
      ) : null}
    </div>
  );
};
