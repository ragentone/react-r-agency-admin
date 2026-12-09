/** Mirrors runtime `shared/flow/types.ts`. */
export type FlowStepType = 'mail' | 'notify' | 'delay' | 'stop' | 'forward';

export interface IFlowStep {
  type: FlowStepType;
  subject: string;
  body: string;
  recipients: string;
  delayHours: number;
}

export interface IFlowRow {
  id: string;
  name: string;
  event: string;
  active: boolean;
  stepCount: number;
}

export interface IFlowDetail {
  id: string;
  name: string;
  event: string;
  active: boolean;
  steps: IFlowStep[];
}

export interface IFlowLog {
  id: string;
  userId: string;
  stepPosition: number;
  action: string;
  result: string;
  message: string;
  createdAt: string;
}

export interface IFlowResult {
  success: boolean;
  error?: string | null;
  field?: string | null;
  /** Technische Meldung (Netzwerk/GraphQL), nur zur Anzeige. */
  message?: string;
}

/** A trigger registered by a module or app (`adminFlowTriggers`). */
export interface IFlowTrigger {
  event: string;
  label: { de: string; en: string; ru: string };
  placeholders: string[];
  /** Module or app that registers the trigger. */
  source: string;
  steps: FlowStepType[];
}

/** An admin offered in the recipient picker of a notification step. */
export interface IFlowAdmin {
  id: string;
  alias: string;
  email: string;
}
