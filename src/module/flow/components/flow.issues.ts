export interface IIssue {
  /** Id of the field the message belongs to. */
  id: string;
  text: string;
}

type TFn = (key: string, options?: Record<string, unknown>) => string;

/** Every problem as one line for the summary. */
export const collectIssues = (errors: Record<string, unknown>, t: TFn): IIssue[] => {
  const issues: IIssue[] = [];
  if (typeof errors.name === 'string')
    issues.push({ id: 'flow-name', text: `${t('form.name')}: ${errors.name}` });
  if (typeof errors.event === 'string')
    issues.push({ id: 'flow-trigger', text: `${t('form.trigger')}: ${errors.event}` });
  if (typeof errors.steps === 'string') issues.push({ id: 'flow-steps', text: errors.steps });
  if (Array.isArray(errors.steps)) {
    errors.steps.forEach((step: unknown, index: number) => {
      if (!step || typeof step !== 'object') return;
      for (const [key, message] of Object.entries(step as Record<string, unknown>)) {
        if (typeof message !== 'string') continue;
        const text = `${t('error.step', { n: index + 1 })} · ${t(`step.${key}`)}: ${message}`;
        issues.push({ id: `step-${index}-${key}`, text });
      }
    });
  }
  return issues;
};

/** Scrolls to a field and puts the cursor into it. */
export const focusField = (id: string) => {
  const element = document.getElementById(id);
  element?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  element?.focus();
};
