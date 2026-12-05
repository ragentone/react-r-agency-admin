import { parse } from 'graphql';

import { run } from './api.run';
import type { IShopItemSummary } from './item.types';

const DashboardQuery = parse(`
  query AdminShopDashboard {
    adminShopDashboardGet { success error tasks schedule }
  }
`);

/** An article with the date of its next change. */
export interface IShopScheduleEntry extends IShopItemSummary {
  kind: 'publish' | 'hide';
  /** ISO time. */
  at: string;
}

export interface IShopDashboard {
  total: number;
  active: number;
  drafts: number;
  withoutPrice: number;
  withoutImage: number;
  withoutCategory: number;
  withoutChannel: number;
  referencesInactive: number;
  categoriesInactive: number;
  requestsNew: number;
  schedule: IShopScheduleEntry[];
}

export const ShopDashboardApi = {
  get: () =>
    run(DashboardQuery, 'adminShopDashboardGet', raw => ({
      ...(raw.tasks as Omit<IShopDashboard, 'schedule'>),
      schedule: raw.schedule as IShopScheduleEntry[],
    })),
};
