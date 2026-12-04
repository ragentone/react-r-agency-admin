import { parse } from 'graphql';

import { type IRaw, run } from './api.run';
import type { IShopCategory, IShopCategoryValues, ShopMoveDirection } from './category.types';

const RESULT = 'success error field categories';

const ListQuery = parse(`
  query AdminShopCategoryList {
    adminShopCategoryList { ${RESULT} }
  }
`);
const SaveMutation = parse(`
  mutation AdminShopCategorySave($id: ID, $values: JSON!) {
    adminShopCategorySave(id: $id, values: $values) { ${RESULT} }
  }
`);
const MoveMutation = parse(`
  mutation AdminShopCategoryMove($id: ID!, $direction: String!) {
    adminShopCategoryMove(id: $id, direction: $direction) { ${RESULT} }
  }
`);
const PlaceMutation = parse(`
  mutation AdminShopCategoryPlace($id: ID!, $parentId: ID, $index: Int!) {
    adminShopCategoryPlace(id: $id, parentId: $parentId, index: $index) { ${RESULT} }
  }
`);
const DeleteMutation = parse(`
  mutation AdminShopCategoryDelete($id: ID!) {
    adminShopCategoryDelete(id: $id) { ${RESULT} }
  }
`);

const categories = (raw: IRaw) => raw.categories as IShopCategory[];

export const ShopCategoryApi = {
  list: () => run(ListQuery, 'adminShopCategoryList', categories),
  save: (id: string | null, values: IShopCategoryValues) =>
    run(SaveMutation, 'adminShopCategorySave', categories, { id, values }),
  move: (id: string, direction: ShopMoveDirection) =>
    run(MoveMutation, 'adminShopCategoryMove', categories, { id, direction }),
  place: (id: string, parentId: string | null, index: number) =>
    run(PlaceMutation, 'adminShopCategoryPlace', categories, { id, parentId, index }),
  remove: (id: string) => run(DeleteMutation, 'adminShopCategoryDelete', categories, { id }),
};
