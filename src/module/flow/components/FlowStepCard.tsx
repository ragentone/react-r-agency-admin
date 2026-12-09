import { Button } from '@ui/shad-cn/components/button.tsx';
import { Field, FieldError } from '@ui/shad-cn/components/field.tsx';
import { Input } from '@ui/shad-cn/components/input.tsx';
import { Label } from '@ui/shad-cn/components/label.tsx';
import { Textarea } from '@ui/shad-cn/components/textarea.tsx';
import { Bell, Clock, Forward, Mail, OctagonX } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { FLOW_MAX_HOURS } from '../const';
import type { FlowStepType, IFlowStep } from '../types';
import { AdminPicker } from './AdminPicker';
import { FlowMailBody } from './FlowMailBody';
import { FlowStepRemove } from './FlowStepRemove';

export type StepErrors = Partial<
  Record<'type' | 'subject' | 'body' | 'recipients' | 'delayHours', string>
>;

interface IProps {
  step: IFlowStep;
  index: number;
  /** Placeholders of the chosen trigger, e.g. `name`, `email`. */
  placeholders: string[];
  errors: StepErrors;
  types: FlowStepType[];
  onChange: (step: IFlowStep) => void;
  onRemove: () => void;
}

const TYPES: { type: FlowStepType; icon: React.ElementType; label: string }[] = [
  { type: 'mail', icon: Mail, label: 'step.mail' },
  { type: 'notify', icon: Bell, label: 'step.notify' },
  { type: 'delay', icon: Clock, label: 'step.delay' },
  { type: 'stop', icon: OctagonX, label: 'step.stop' },
  { type: 'forward', icon: Forward, label: 'step.forward' },
];

/** One step in the editor: type switch, then the fields of the type. Errors show under each field. */
export const FlowStepCard: React.FC<IProps> = ({
  step,
  index,
  placeholders,
  errors,
  types,
  onChange,
  onRemove,
}) => {
  const { t } = useTranslation('flow');
  const set = (patch: Partial<IFlowStep>) => onChange({ ...step, ...patch });
  const invalid = (key: keyof StepErrors) => (errors[key] ? true : undefined);

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-border/50 bg-background p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-medium text-muted-foreground">{index + 1}</span>
        <FlowStepRemove onRemove={onRemove} />
      </div>

      <div className="flex flex-wrap gap-2">
        {TYPES.filter(item => types.includes(item.type) || item.type === step.type).map(
          ({ type, icon: Icon, label }) => (
            <Button
              key={type}
              size="sm"
              variant={step.type === type ? 'default' : 'outline'}
              className="border-border/50"
              onClick={() => set({ type })}
            >
              <Icon />
              {t(label)}
            </Button>
          )
        )}
      </div>
      <FieldError>{errors.type}</FieldError>

      {(step.type === 'mail' || step.type === 'notify' || step.type === 'forward') && (
        <div className="flex flex-col gap-3">
          {step.type !== 'forward' && (
            <Field className="gap-1.5" data-invalid={invalid('subject')}>
              <Label htmlFor={`step-${index}-subject`}>{t('step.subject')}</Label>
              <Input
                id={`step-${index}-subject`}
                className="h-12 border-border/50 text-base"
                aria-invalid={invalid('subject')}
                value={step.subject}
                onChange={e => set({ subject: e.target.value })}
              />
              <FieldError>{errors.subject}</FieldError>
            </Field>
          )}

          {step.type !== 'forward' &&
            (step.type === 'mail' ? (
              <FlowMailBody
                id={`step-${index}-body`}
                label={t('step.body')}
                hint={t('step.bodyHint', { list: placeholders.map(key => `{${key}}`).join(', ') })}
                value={step.body}
                error={errors.body}
                placeholders={placeholders}
                onChange={body => set({ body })}
              />
            ) : (
              <Field className="gap-1.5" data-invalid={invalid('body')}>
                <Label htmlFor={`step-${index}-body`}>{t('step.body')}</Label>
                <Textarea
                  id={`step-${index}-body`}
                  className="min-h-28 border-border/50"
                  aria-invalid={invalid('body')}
                  value={step.body}
                  onChange={e => set({ body: e.target.value })}
                />
                <p className="text-xs text-muted-foreground">
                  {t('step.bodyHint', { list: placeholders.map(key => `{${key}}`).join(', ') })}
                </p>
                <FieldError>{errors.body}</FieldError>
              </Field>
            ))}

          {(step.type === 'mail' || step.type === 'forward') && (
            <Field className="gap-1.5" data-invalid={invalid('recipients')}>
              <Label htmlFor={`step-${index}-recipients`}>{t('step.recipients')}</Label>
              <Input
                id={`step-${index}-recipients`}
                className="h-12 border-border/50 text-base"
                aria-invalid={invalid('recipients')}
                value={step.recipients}
                onChange={e => set({ recipients: e.target.value })}
              />
              <p className="text-xs text-muted-foreground">{t('step.recipientsHint')}</p>
              <FieldError>{errors.recipients}</FieldError>
            </Field>
          )}

          {step.type === 'notify' && (
            <AdminPicker
              id={`step-${index}-admins`}
              label={t('step.admins')}
              hint={t('step.adminsHint')}
              value={step.recipients
                .split(',')
                .map(v => v.trim())
                .filter(Boolean)}
              onChange={ids => set({ recipients: ids.join(', ') })}
            />
          )}
        </div>
      )}

      {step.type === 'delay' && (
        <Field className="gap-1.5" data-invalid={invalid('delayHours')}>
          <Label htmlFor={`step-${index}-delayHours`}>{t('step.delayHours')}</Label>
          <Input
            id={`step-${index}-delayHours`}
            type="number"
            min={1}
            max={FLOW_MAX_HOURS}
            className="h-12 border-border/50 text-base"
            aria-invalid={invalid('delayHours')}
            value={step.delayHours}
            onChange={e => set({ delayHours: Number(e.target.value) })}
          />
          <FieldError>{errors.delayHours}</FieldError>
        </Field>
      )}

      {step.type === 'stop' && (
        <p className="text-sm text-muted-foreground">{t('step.stopHint')}</p>
      )}
    </div>
  );
};
