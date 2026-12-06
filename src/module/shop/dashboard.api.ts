import { parse } from 'graphql';

import { run } from './api.run';
import type { IShopItemSummary } from './item.types';

const DashboardQuery = parse(`
  query AdminShopDashboard {
    adminShopDashboardGet { success error schedule }
  }
`);

/** An article with the date of its next change. */
export interface IShopScheduleEntry extends IShopItemSummary {
  kind: 'publish' | 'hide';
  /** ISO time. */
  at: string;
}

export interface IShopDashboard {
  schedule: IShopScheduleEntry[];
}

export const ShopDashboardApi = {
  get: () =>
    run(DashboardQuery, 'adminShopDashboardGet', raw => ({
      schedule: raw.schedule as IShopScheduleEntry[],
    })),
};
