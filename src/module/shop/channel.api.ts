import { parse } from 'graphql';

import { type IRaw, run } from './api.run';
import type { IShopChannel, IShopChannelValues } from './channel.types';

const RESULT = 'success error field channels';

const ListQuery = parse(`
  query AdminShopChannelList {
    adminShopChannelList { ${RESULT} }
  }
`);
const SaveMutation = parse(`
  mutation AdminShopChannelSave($id: ID, $values: JSON!) {
    adminShopChannelSave(id: $id, values: $values) { ${RESULT} }
  }
`);
const DeleteMutation = parse(`
  mutation AdminShopChannelDelete($id: ID!) {
    adminShopChannelDelete(id: $id) { ${RESULT} }
  }
`);

const channels = (raw: IRaw) => raw.channels as IShopChannel[];

export const ShopChannelApi = {
  list: () => run(ListQuery, 'adminShopChannelList', channels),
  save: (id: string | null, values: IShopChannelValues) =>
    run(SaveMutation, 'adminShopChannelSave', channels, { id, values }),
  remove: (id: string) => run(DeleteMutation, 'adminShopChannelDelete', channels, { id }),
};
