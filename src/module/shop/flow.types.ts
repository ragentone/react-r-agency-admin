import { SHOP_PAYMENT_STATUSES } from './offer.types';
import { SHOP_ORDER_STATUSES } from './order.types';
import { SHOP_REQUEST_STATUSES } from './request.types';

/** Mirrors the runtime `types/flow.ts`: events, actions and the values they allow. */
export const FLOW_EVENTS = [
  'checkout.order',
  'request.created',
  'request.cancelled',
  'customer.created',
  'offer.answered',
  'order.status',
  'order.payment',
  'stock.low',
] as const;
export type ShopFlowEvent = (typeof FLOW_EVENTS)[number];

export const FLOW_ACTIONS = [
  'mailCustomer',
  'mailAdmin',
  'notifyAdmin',
  'mailCustom',
  'setStatus',
  'addNote',
  'delay',
  'stop',
  'adjustStock',
] as const;
export type ShopFlowActionType = (typeof FLOW_ACTIONS)[number];

export const FLOW_EVENT_VALUES: Record<ShopFlowEvent, readonly string[] | null> = {
  'checkout.order': null,
  'request.created': null,
  'request.cancelled': null,
  'customer.created': null,
  'stock.low': null,
  'offer.answered': ['accepted', 'declined'],
  'order.status': SHOP_ORDER_STATUSES,
  'order.payment': SHOP_PAYMENT_STATUSES,
};

export const FLOW_SET_STATUS: Record<ShopFlowEvent, readonly string[] | null> = {
  'checkout.order': null,
  'request.created': SHOP_REQUEST_STATUSES,
  'request.cancelled': null,
  'customer.created': null,
  'stock.low': null,
  'offer.answered': null,
  'order.status': SHOP_ORDER_STATUSES,
  'order.payment': SHOP_PAYMENT_STATUSES,
};

/** Longest wait of a delay step, in hours (30 days). */
export const FLOW_DELAY_MAX_HOURS = 720;

export interface IShopFlowStep {
  kind: 'condition' | 'action';
  type: string;
  title: string;
  value: string;
  /** mailCustom: comma separated addresses. */
  recipients?: string;
}

export interface IShopFlowDraft {
  name: string;
  event: ShopFlowEvent;
  active: boolean;
  steps: IShopFlowStep[];
}

export interface IShopFlowRow {
  id: string;
  name: string;
  event: string;
  active: boolean;
  stepCount: number;
}

export interface IShopFlowDetail {
  id: string;
  name: string;
  event: string;
  active: boolean;
  steps: IShopFlowStep[];
}

/** i18n key part of an event: `request.created` becomes `request_created` (dots are key separators). */
export const flowEventKey = (event: string) => event.replace('.', '_');

/** Whether a step still fits the event, used when the event changes. */
export const stepFits = (event: ShopFlowEvent, step: IShopFlowStep): boolean => {
  if (step.kind === 'condition') return Boolean(FLOW_EVENT_VALUES[event]?.includes(step.value));
  if (step.type === 'setStatus') return Boolean(FLOW_SET_STATUS[event]?.includes(step.value));
  return true;
};

export interface IShopFlowLog {
  id: string;
  number: string;
  action: string;
  result: 'done' | 'failed' | 'skipped';
  message: string;
  createdAt: string;
}
