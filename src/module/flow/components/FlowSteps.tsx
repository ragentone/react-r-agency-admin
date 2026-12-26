import { Button } from '@ui/shad-cn/components/button.tsx';
import { Plus } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { FlowStepType, IFlowStep } from '../types';
import { FlowStepCard, type StepErrors } from './FlowStepCard';

const emptyStep = (type: FlowStepType): IFlowStep => ({
  type,
  subject: '',
  body: '',
  recipients: '',
  delayHours: type === 'delay' ? 24 : 0,
});

interface IProps {
  steps: IFlowStep[];
  placeholders: string[];
  /** Step types the trigger allows. */
  types: FlowStepType[];
  stepErrors: (index: number) => StepErrors;
  onChange: (steps: IFlowStep[]) => void;
}

/** The steps of a flow, top to bottom, with the buttons that add a step of each type. */
export const FlowSteps: React.FC<IProps> = ({
  steps,
  placeholders,
  types,
  stepErrors,
  onChange,
}) => {
  const { t } = useTranslation('flow');
  return (
    <section className="flex flex-col gap-3" id="flow-steps">
      <h2 className="text-sm font-medium text-muted-foreground">{t('form.steps')}</h2>
      {steps.map((step, index) => (
        <FlowStepCard
          key={index}
          step={step}
          index={index}
          placeholders={placeholders}
          errors={stepErrors(index)}
          types={types}
          onChange={next => onChange(steps.map((item, i) => (i === index ? next : item)))}
          onRemove={() => onChange(steps.filter((_, i) => i !== index))}
        />
      ))}
      <div className="flex flex-wrap gap-2">
        {types.map(type => (
          <Button
            key={type}
            type="button"
            variant="outline"
            className="border-border/50"
            onClick={() => onChange([...steps, emptyStep(type)])}
          >
            <Plus />
            {t(`form.add.${type}`)}
          </Button>
        ))}
      </div>
    </section>
  );
};
