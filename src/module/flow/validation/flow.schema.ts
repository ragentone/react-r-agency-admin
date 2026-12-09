import * as Yup from 'yup';

import type { FlowStepType, IFlowStep, IFlowTrigger } from '../types';

export interface IFlowFormValues {
  name: string;
  event: string;
  active: boolean;
  steps: IFlowStep[];
}

type TFn = (key: string, options?: Record<string, unknown>) => string;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_RECIPIENTS = 10;
const MAX_HOURS = 720;
const MAX_STEPS = 30;
const MAX_NAME = 120;
const MAX_SUBJECT = 200;
const MAX_MAIL_BODY = 20000;
const MAX_NOTIFY_BODY = 2000;

/** Comma-separated list to trimmed, non-empty entries. */
export const splitList = (value: string): string[] =>
  value
    .split(',')
    .map(entry => entry.trim())
    .filter(Boolean);

/**
 * Checks the editor form. Each problem is attached to its field path (`name`, `event`,
 * `steps.0.subject`), so the form shows the message at the field.
 */
export const createFlowSchema = (t: TFn, triggers: IFlowTrigger[] = []) => {
  const required = t('validation.required');
  const max = (value: number) => t('validation.max', { max: value });

  const step = Yup.object({
    type: Yup.string().required(),
    subject: Yup.string().default(''),
    body: Yup.string().default(''),
    recipients: Yup.string().default(''),
    delayHours: Yup.number().default(0),
  }).test('step-fields', '', function (value) {
    const v = (value ?? {}) as Partial<IFlowStep> & { type?: FlowStepType };
    const errors: Yup.ValidationError[] = [];
    /* Full path (`steps[0].subject`), so Formik puts the message on the step field. */
    const fail = (key: string, message: string) =>
      errors.push(this.createError({ path: `${this.path}.${key}`, message }));

    if (v.type === 'mail' || v.type === 'notify') {
      const subject = (v.subject ?? '').trim();
      if (!subject) fail('subject', required);
      else if (subject.length > MAX_SUBJECT) fail('subject', max(MAX_SUBJECT));

      const body = (v.body ?? '').replace(/<[^>]*>/g, '').trim();
      const limit = v.type === 'mail' ? MAX_MAIL_BODY : MAX_NOTIFY_BODY;
      if (!body) fail('body', required);
      else if (body.length > limit) fail('body', max(limit));
    }

    if (v.type === 'mail' || v.type === 'forward') {
      const list = splitList(v.recipients ?? '');
      if (list.length === 0) fail('recipients', required);
      else if (list.some(address => !EMAIL.test(address)))
        fail('recipients', t('validation.emailInvalid'));
      else if (list.length > MAX_RECIPIENTS)
        fail('recipients', t('validation.recipientsMax', { max: MAX_RECIPIENTS }));
    }

    if (v.type === 'delay') {
      const hours = Number(v.delayHours);
      if (!Number.isInteger(hours)) fail('delayHours', t('validation.whole'));
      else if (hours < 1 || hours > MAX_HOURS)
        fail('delayHours', t('validation.hours', { max: MAX_HOURS }));
    }

    return errors.length > 0 ? new Yup.ValidationError(errors) : true;
  });

  const root = Yup.object({
    name: Yup.string().trim().required(required).max(MAX_NAME, max(MAX_NAME)),
    event: Yup.string().required(required),
    active: Yup.boolean().default(true),
    steps: Yup.array()
      .of(step)
      .max(MAX_STEPS, t('validation.stepsMax', { max: MAX_STEPS })),
  });

  /* Each step type must be allowed by the chosen trigger. */
  return root.test('steps-allowed', '', function (value) {
    const current = value as IFlowFormValues | undefined;
    const trigger = triggers.find(item => item.event === current?.event);
    if (!trigger) return true;
    const errors = (current?.steps ?? []).flatMap((step, index) =>
      trigger.steps.includes(step.type)
        ? []
        : [
            this.createError({
              path: `steps[${index}].type`,
              message: t('validation.stepNotAllowed'),
            }),
          ]
    );
    return errors.length > 0 ? new Yup.ValidationError(errors) : true;
  });
};
