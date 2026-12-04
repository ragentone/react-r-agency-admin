import { parse } from 'graphql';

import { type IRaw, run } from './api.run';
import type { IShopFieldSet } from './field.types';

const RESULT = 'success error field sets';

const ListQuery = parse(`
  query AdminShopFieldList {
    adminShopFieldList { ${RESULT} }
  }
`);
const SaveMutation = parse(`
  mutation AdminShopFieldSave($id: ID, $values: JSON!) {
    adminShopFieldSave(id: $id, values: $values) { ${RESULT} }
  }
`);
const DeleteMutation = parse(`
  mutation AdminShopFieldDelete($id: ID!) {
    adminShopFieldDelete(id: $id) { ${RESULT} }
  }
`);

const sets = (raw: IRaw) => raw.sets as IShopFieldSet[];

export const ShopFieldApi = {
  list: () => run(ListQuery, 'adminShopFieldList', sets),
  save: (id: string | null, values: Omit<IShopFieldSet, 'id'>) =>
    run(SaveMutation, 'adminShopFieldSave', sets, { id, values }),
  remove: (id: string) => run(DeleteMutation, 'adminShopFieldDelete', sets, { id }),
};
