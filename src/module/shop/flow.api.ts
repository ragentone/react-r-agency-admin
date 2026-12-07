import { parse } from 'graphql';

import { run } from './api.run';
import type { IShopFlowDetail, IShopFlowDraft, IShopFlowLog, IShopFlowRow } from './flow.types';

const RESULT = 'success error field';

const ListQuery = parse(`
  query AdminShopFlowList($search: String, $page: Int, $pageSize: Int) {
    adminShopFlowList(search: $search, page: $page, pageSize: $pageSize) { ${RESULT} flows total }
  }
`);
const GetQuery = parse(`
  query AdminShopFlowGet($id: ID!) {
    adminShopFlowGet(id: $id) { ${RESULT} flow }
  }
`);
const LogsQuery = parse(`
  query AdminShopFlowLogs($id: ID!) {
    adminShopFlowLogs(id: $id) { ${RESULT} logs }
  }
`);
const SaveMutation = parse(`
  mutation AdminShopFlowSave($id: ID, $values: JSON!) {
    adminShopFlowSave(id: $id, values: $values) { ${RESULT} id }
  }
`);
const DeleteMutation = parse(`
  mutation AdminShopFlowDelete($id: ID!) {
    adminShopFlowDelete(id: $id) { ${RESULT} }
  }
`);

/** Flows of the shop (`adminShopFlow<Name>`). */
export const ShopFlowApi = {
  list: () =>
    run(
      ListQuery,
      'adminShopFlowList',
      raw => ({ rows: (raw.flows ?? []) as IShopFlowRow[], total: Number(raw.total ?? 0) }),
      { page: 1, pageSize: 200, search: null }
    ),
  get: (id: string) => run(GetQuery, 'adminShopFlowGet', raw => raw.flow as IShopFlowDetail, { id }),
  save: (id: string | null, values: IShopFlowDraft) =>
    run(SaveMutation, 'adminShopFlowSave', raw => ({ id: String(raw.id ?? '') }), { id, values }),
  logs: (id: string) =>
    run(LogsQuery, 'adminShopFlowLogs', raw => (raw.logs ?? []) as IShopFlowLog[], { id }),
  remove: (id: string) => run(DeleteMutation, 'adminShopFlowDelete', () => ({}), { id }),
};
