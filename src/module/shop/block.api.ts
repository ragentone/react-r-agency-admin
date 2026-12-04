import { parse } from 'graphql';

import { type IRaw, run } from './api.run';
import { toServerBlock } from './block.defaults';
import type { IShopBlock, IShopLayout } from './block.types';

const RESULT = 'success error field layout';

const GetQuery = parse(`
  query AdminShopLayoutGet {
    adminShopLayoutGet { ${RESULT} }
  }
`);
const SaveMutation = parse(`
  mutation AdminShopLayoutSave($blocks: JSON!) {
    adminShopLayoutSave(blocks: $blocks) { ${RESULT} }
  }
`);
const PublishMutation = parse(`
  mutation AdminShopLayoutPublish {
    adminShopLayoutPublish { ${RESULT} }
  }
`);
const DiscardMutation = parse(`
  mutation AdminShopLayoutDiscard {
    adminShopLayoutDiscard { ${RESULT} }
  }
`);

const layout = (raw: IRaw) => raw.layout as IShopLayout;

export const ShopLayoutApi = {
  get: () => run(GetQuery, 'adminShopLayoutGet', layout),
  save: (blocks: IShopBlock[]) =>
    run(SaveMutation, 'adminShopLayoutSave', layout, { blocks: blocks.map(toServerBlock) }),
  publish: () => run(PublishMutation, 'adminShopLayoutPublish', layout),
  discard: () => run(DiscardMutation, 'adminShopLayoutDiscard', layout),
};
