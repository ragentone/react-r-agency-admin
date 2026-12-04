import { parse } from 'graphql';

import { type IRaw, run } from './api.run';
import type {
  IShopNumberRange,
  IShopNumberValues,
  IShopOverview,
  IShopSettings,
  IShopTaxRate,
  IShopTaxValues,
  ShopNumberKey,
} from './types';

/* Parsed here instead of codegen `graphql()` (works before Vite saw the new operation). */
const OverviewQuery = parse(`
  query AdminShopOverview {
    adminShopOverview { success error settings taxRates numberRanges }
  }
`);
const SettingsSaveMutation = parse(`
  mutation AdminShopSettingsSave($values: JSON!) {
    adminShopSettingsSave(values: $values) { success error field settings }
  }
`);
const TaxSaveMutation = parse(`
  mutation AdminShopTaxSave($id: ID, $values: JSON!) {
    adminShopTaxSave(id: $id, values: $values) { success error field taxRates }
  }
`);
const TaxDeleteMutation = parse(`
  mutation AdminShopTaxDelete($id: ID!) {
    adminShopTaxDelete(id: $id) { success error field taxRates }
  }
`);
const NumberSaveMutation = parse(`
  mutation AdminShopNumberSave($key: String!, $values: JSON!) {
    adminShopNumberSave(key: $key, values: $values) { success error field numberRange }
  }
`);

const taxRates = (raw: IRaw) => raw.taxRates as IShopTaxRate[];
const settings = (raw: IRaw) => raw.settings as IShopSettings;
const range = (raw: IRaw) => raw.numberRange as IShopNumberRange;
const overview = (raw: IRaw) => raw as unknown as IShopOverview;

export const ShopAdminApi = {
  overview: () => run(OverviewQuery, 'adminShopOverview', overview),
  saveSettings: (values: IShopSettings) =>
    run(SettingsSaveMutation, 'adminShopSettingsSave', settings, { values }),
  saveTax: (id: string | null, values: IShopTaxValues) =>
    run(TaxSaveMutation, 'adminShopTaxSave', taxRates, { id, values }),
  deleteTax: (id: string) => run(TaxDeleteMutation, 'adminShopTaxDelete', taxRates, { id }),
  saveNumber: (key: ShopNumberKey, values: IShopNumberValues) =>
    run(NumberSaveMutation, 'adminShopNumberSave', range, { key, values }),
};
