import { parse } from 'graphql';

import { type IRaw, run } from './api.run';
import type { ShopMoveDirection } from './category.types';
import type { IShopReference, IShopReferenceValues } from './reference.types';

const RESULT = 'success error field references';

const ListQuery = parse(`
  query AdminShopReferenceList {
    adminShopReferenceList { ${RESULT} }
  }
`);
const SaveMutation = parse(`
  mutation AdminShopReferenceSave($id: ID, $values: JSON!) {
    adminShopReferenceSave(id: $id, values: $values) { ${RESULT} }
  }
`);
const MoveMutation = parse(`
  mutation AdminShopReferenceMove($id: ID!, $direction: String!) {
    adminShopReferenceMove(id: $id, direction: $direction) { ${RESULT} }
  }
`);
const DeleteMutation = parse(`
  mutation AdminShopReferenceDelete($id: ID!) {
    adminShopReferenceDelete(id: $id) { ${RESULT} }
  }
`);

const references = (raw: IRaw) => raw.references as IShopReference[];

export const ShopReferenceApi = {
  list: () => run(ListQuery, 'adminShopReferenceList', references),
  save: (id: string | null, values: IShopReferenceValues) =>
    run(SaveMutation, 'adminShopReferenceSave', references, { id, values }),
  move: (id: string, direction: ShopMoveDirection) =>
    run(MoveMutation, 'adminShopReferenceMove', references, { id, direction }),
  remove: (id: string) => run(DeleteMutation, 'adminShopReferenceDelete', references, { id }),
};
