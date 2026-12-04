import { parse } from 'graphql';

import { type IRaw, run } from './api.run';
import { toServerBlock } from './block.defaults';
import type { IShopBlock, IShopLayout } from './block.types';

const RESULT = 'success error field layout';

const GetQuery = parse(`
  query AdminShopLayoutGet($category: ID) {
    adminShopLayoutGet(category: $category) { ${RESULT} }
  }
`);
const SaveMutation = parse(`
  mutation AdminShopLayoutSave($blocks: JSON!, $category: ID) {
    adminShopLayoutSave(blocks: $blocks, category: $category) { ${RESULT} }
  }
`);
const PublishMutation = parse(`
  mutation AdminShopLayoutPublish($category: ID) {
    adminShopLayoutPublish(category: $category) { ${RESULT} }
  }
`);
const DiscardMutation = parse(`
  mutation AdminShopLayoutDiscard($category: ID) {
    adminShopLayoutDiscard(category: $category) { ${RESULT} }
  }
`);

const layout = (raw: IRaw) => raw.layout as IShopLayout;

/** `category` null = start page. */
export const ShopLayoutApi = {
  get: (category: string | null) => run(GetQuery, 'adminShopLayoutGet', layout, { category }),
  save: (category: string | null, blocks: IShopBlock[]) =>
    run(SaveMutation, 'adminShopLayoutSave', layout, {
      category,
      blocks: blocks.map(toServerBlock),
    }),
  publish: (category: string | null) =>
    run(PublishMutation, 'adminShopLayoutPublish', layout, { category }),
  discard: (category: string | null) =>
    run(DiscardMutation, 'adminShopLayoutDiscard', layout, { category }),
};
