import { parse } from 'graphql';

import { type IRaw, run } from './api.run';
import type {
  IShopItemVariants,
  IShopVariantGroup,
  IShopVariantGroupValues,
  IShopVariantRow,
} from './variant.types';

const GROUP_RESULT = 'success error groups';
const ITEM_RESULT = 'success error optionIds variants';

const GroupList = parse(`
  query AdminShopVariantGroupList {
    adminShopVariantGroupList { ${GROUP_RESULT} }
  }
`);
const GroupSave = parse(`
  mutation AdminShopVariantGroupSave($id: ID, $values: JSON!) {
    adminShopVariantGroupSave(id: $id, values: $values) { ${GROUP_RESULT} }
  }
`);
const GroupDelete = parse(`
  mutation AdminShopVariantGroupDelete($id: ID!) {
    adminShopVariantGroupDelete(id: $id) { ${GROUP_RESULT} }
  }
`);
const ItemQuery = parse(`
  query AdminShopItemVariantList($itemId: ID!) {
    adminShopItemVariantList(itemId: $itemId) { ${ITEM_RESULT} }
  }
`);
const ItemSave = parse(`
  mutation AdminShopItemVariantSave($itemId: ID!, $optionIds: JSON!) {
    adminShopItemVariantSave(itemId: $itemId, optionIds: $optionIds) { ${ITEM_RESULT} }
  }
`);
const ItemUpdate = parse(`
  mutation AdminShopItemVariantUpdate($itemId: ID!, $variantId: ID!, $values: JSON!) {
    adminShopItemVariantUpdate(itemId: $itemId, variantId: $variantId, values: $values) { ${ITEM_RESULT} }
  }
`);

const groups = (raw: IRaw) => raw.groups as IShopVariantGroup[];
const item = (raw: IRaw): IShopItemVariants => ({
  optionIds: raw.optionIds as string[],
  variants: raw.variants as IShopVariantRow[],
});

export const ShopVariantApi = {
  groups: () => run(GroupList, 'adminShopVariantGroupList', groups),
  saveGroup: (id: string | null, values: IShopVariantGroupValues) =>
    run(GroupSave, 'adminShopVariantGroupSave', groups, { id, values }),
  removeGroup: (id: string) => run(GroupDelete, 'adminShopVariantGroupDelete', groups, { id }),
  item: (itemId: string) => run(ItemQuery, 'adminShopItemVariantList', item, { itemId }),
  saveItem: (itemId: string, optionIds: string[]) =>
    run(ItemSave, 'adminShopItemVariantSave', item, { itemId, optionIds }),
  updateVariant: (
    itemId: string,
    variantId: string,
    values: Pick<IShopVariantRow, 'price' | 'stock' | 'active'>
  ) => run(ItemUpdate, 'adminShopItemVariantUpdate', item, { itemId, variantId, values }),
};
