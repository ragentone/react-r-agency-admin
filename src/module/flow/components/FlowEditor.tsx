import { useNotify } from '@core/notify/hooks/use.notify.tsx';
import { useNavigate } from '@tanstack/react-router';
import { Field, FieldError, FieldLabel } from '@ui/shad-cn/components/field.tsx';
import { Input } from '@ui/shad-cn/components/input.tsx';
import { Skeleton } from '@ui/shad-cn/components/skeleton.tsx';
import { Switch } from '@ui/shad-cn/components/switch.tsx';
import { Form, Formik, type FormikHelpers } from 'formik';
import React, { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { FlowApi } from '../api';
import { FLOW_STEP_TYPES, flowPath } from '../const';
import { useFlowTriggers } from '../hooks/use-flow-triggers';
import type { IFlowDetail } from '../types';
import { createFlowSchema, type IFlowFormValues } from '../validation/flow.schema';
import { collectIssues } from './flow.issues';
import { FlowActions } from './FlowActions';
import { FlowIssues } from './FlowIssues';
import { FlowLogs } from './FlowLogs';
import type { StepErrors } from './FlowStepCard';
import { FlowSteps } from './FlowSteps';
import { FlowTriggerPicker } from './FlowTriggerPicker';

interface IStatus {
  saved?: boolean;
  error?: string;
}

/** Server fields that have a visible slot in the editor (name, event, each step field). */
const SHOWN_FIELD = /^(name|event|steps\.\d+\.(type|subject|body|recipients|delayHours))$/;

/** Flow editor (Formik + Yup): errors show under the field and in a summary that jumps to it. */
export const FlowEditor: React.FC<{ flowId: string }> = ({ flowId }) => {
  const { t } = useTranslation('flow');
  const navigate = useNavigate();
  const { triggers } = useFlowTriggers();
  const isNew = flowId === 'new';
  const [detail, setDetail] = useState<IFlowDetail | null>(null);
  const [loading, setLoading] = useState(!isNew);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    if (isNew) return;
    void FlowApi.get(flowId).then(result => {
      if (result.flow) setDetail(result.flow);
      else setLoadError(result.error ?? 'unknown');
      setLoading(false);
    });
  }, [flowId, isNew]);

  const initialValues = useMemo<IFlowFormValues>(
    () =>
      detail
        ? { name: detail.name, event: detail.event, active: detail.active, steps: detail.steps }
        : { name: '', event: triggers[0]?.event ?? '', active: true, steps: [] },
    [detail, triggers]
  );
  const schema = useMemo(() => createFlowSchema(t, triggers), [t, triggers]);
  const notify = useNotify();
  const toast = (type: 'success' | 'error', message: string) =>
    notify.show({ position: 'top-right', type, message });

  const submit = async (values: IFlowFormValues, helpers: FormikHelpers<IFlowFormValues>) => {
    helpers.setStatus({});
    const result = await FlowApi.save(isNew ? null : flowId, values);
    if (!result.success) {
      const message = t(`error.${result.error ?? 'unknown'}`, { defaultValue: t('error.unknown') });
      const text = result.message ? `${message} (${result.message})` : message;
      toast('error', text);
      /* Field errors show under their field or step; everything else goes to the status line. */
      if (result.field && SHOWN_FIELD.test(result.field)) helpers.setFieldError(result.field, text);
      else helpers.setStatus({ error: text });
      return;
    }
    toast('success', t('form.saved'));
    if (isNew && result.id) {
      void navigate({ to: flowPath(result.id), replace: true });
      return;
    }
    helpers.setStatus({ saved: true });
  };

  const remove = async (setStatus: (status: IStatus) => void) => {
    const result = await FlowApi.remove(flowId);
    if (!result.success) {
      toast('error', t(`error.${result.error ?? 'unknown'}`, { defaultValue: t('error.unknown') }));
      setStatus({
        error: t(`error.${result.error ?? 'unknown'}`, { defaultValue: t('error.unknown') }),
      });
      return;
    }
    toast('success', t('form.deleted'));
    void navigate({ to: '/admin/flows' });
  };

  if (loading) return <Skeleton className="h-72 rounded-xl" />;
  if (loadError) {
    return (
      <p className="text-sm text-destructive">
        {t(`error.${loadError}`, { defaultValue: t('error.unknown') })}
      </p>
    );
  }

  return (
    <Formik<IFlowFormValues>
      initialValues={initialValues}
      enableReinitialize
      validationSchema={schema}
      onSubmit={submit}
    >
      {({ values, errors, submitCount, status, isSubmitting, setFieldValue, setStatus }) => {
        const flowStatus = (status ?? {}) as IStatus;
        // Errors show after the first submit attempt; afterwards they update while typing.
        const shown = (submitCount > 0 ? errors : {}) as Record<string, unknown>;
        const issues = submitCount > 0 ? collectIssues(errors as Record<string, unknown>, t) : [];
        const fieldError = (key: string) =>
          typeof shown[key] === 'string' ? (shown[key] as string) : undefined;
        const stepErrors = (index: number): StepErrors => {
          const entry = Array.isArray(shown.steps) ? shown.steps[index] : undefined;
          return entry && typeof entry === 'object' ? (entry as StepErrors) : {};
        };
        const placeholders = triggers.find(item => item.event === values.event)?.placeholders ?? [];
        const trigger = triggers.find(item => item.event === values.event);
        const types = trigger?.steps ?? FLOW_STEP_TYPES;

        return (
          <Form className="flex flex-col gap-4">
            <FlowIssues issues={issues} />

            <section className="flex flex-col gap-4 rounded-xl border border-border/50 bg-background p-4">
              <Field className="gap-1.5" data-invalid={Boolean(fieldError('name'))}>
                <FieldLabel htmlFor="flow-name">{t('form.name')}</FieldLabel>
                <Input
                  id="flow-name"
                  name="name"
                  className="h-12 border-border/50 text-base"
                  aria-invalid={Boolean(fieldError('name')) || undefined}
                  value={values.name}
                  onChange={e => setFieldValue('name', e.target.value)}
                />
                <FieldError>{fieldError('name')}</FieldError>
              </Field>
              <FlowTriggerPicker
                id="flow-trigger"
                label={t('form.trigger')}
                value={values.event}
                error={fieldError('event')}
                triggers={triggers}
                onChange={event => setFieldValue('event', event)}
              />
              <div className="flex items-center justify-between gap-3">
                <FieldLabel htmlFor="flow-active">{t('form.active')}</FieldLabel>
                <Switch
                  id="flow-active"
                  checked={values.active}
                  onCheckedChange={checked => setFieldValue('active', checked)}
                />
              </div>
            </section>

            <FlowSteps
              types={types}
              steps={values.steps}
              placeholders={placeholders}
              stepErrors={stepErrors}
              onChange={steps => setFieldValue('steps', steps)}
            />

            {flowStatus.error && <p className="text-sm text-destructive">{flowStatus.error}</p>}

            <FlowActions
              isNew={isNew}
              isSubmitting={isSubmitting}
              onDelete={() => void remove(setStatus)}
            />

            {!isNew && <FlowLogs flowId={flowId} />}
          </Form>
        );
      }}
    </Formik>
  );
};
