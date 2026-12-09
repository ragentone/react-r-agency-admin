import type { IFlowTrigger } from './types';

/** Name of a trigger in the language of the admin (German as fallback). */
export const triggerName = (trigger: IFlowTrigger | undefined, lang: string): string => {
  if (!trigger) return '';
  const key = lang as keyof IFlowTrigger['label'];
  return trigger.label[key] ?? trigger.label.de;
};

/** Name with its source in front, e.g. "Shop · Kunde hat bestellt". */
export const triggerLabel = (trigger: IFlowTrigger | undefined, lang: string): string =>
  trigger ? `${trigger.source} · ${triggerName(trigger, lang)}` : '';
