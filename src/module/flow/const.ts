import type { FlowStepType } from './types';

/** Automation (own module, not shop). Runtime: `shared/flow`. */
export const FLOW_ROUTE = '/admin/flows';
export const FLOW_EDIT_ROUTE = '/admin/flows/$flowId';
export const FLOW_ROLES = 'admin:user';
export const FLOW_MAX_HOURS = 720;

export const flowPath = (id: string) => `/admin/flows/${id}`;

/** Admins per page in the recipient picker. */
export const FLOW_ADMIN_PAGE_SIZE = 25;
/** Most admins one notification step can name. */
export const FLOW_MAX_ADMINS = 10;

/** All step types, in the order the editor offers them. */
export const FLOW_STEP_TYPES: FlowStepType[] = ['mail', 'notify', 'delay', 'stop', 'forward'];
