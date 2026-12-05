import { parse } from 'graphql';

import { run } from './api.run';
import type {
  IShopRequestDetail,
  IShopRequestNotify,
  IShopRequestRow,
  ShopRequestFilter,
  ShopRequestStatus,
} from './request.types';

const RESULT = 'success error field';

const ListQuery = parse(`
  query AdminShopRequestList($status: String) {
    adminShopRequestList(status: $status) { ${RESULT} requests }
  }
`);
const GetQuery = parse(`
  query AdminShopRequestGet($id: ID!) {
    adminShopRequestGet(id: $id) { ${RESULT} request }
  }
`);
const StatusMutation = parse(`
  mutation AdminShopRequestStatus($id: ID!, $status: String!) {
    adminShopRequestStatus(id: $id, status: $status) { ${RESULT} }
  }
`);
const NotifyQuery = parse(`
  query AdminShopRequestNotifyGet {
    adminShopRequestNotifyGet { ${RESULT} notify }
  }
`);
const NotifyMutation = parse(`
  mutation AdminShopRequestNotifySave($values: JSON!) {
    adminShopRequestNotifySave(values: $values) { ${RESULT} notify }
  }
`);
const FileLinkQuery = parse(`
  query AdminShopRequestFileLink($id: ID!) {
    adminShopRequestFileLink(id: $id) { ${RESULT} token }
  }
`);
const DeleteMutation = parse(`
  mutation AdminShopRequestDelete($id: ID!) {
    adminShopRequestDelete(id: $id) { ${RESULT} }
  }
`);

export const ShopRequestApi = {
  list: (filter: ShopRequestFilter) =>
    run(ListQuery, 'adminShopRequestList', raw => raw.requests as IShopRequestRow[], {
      status: filter === 'all' ? null : filter,
    }),
  get: (id: string) =>
    run(GetQuery, 'adminShopRequestGet', raw => raw.request as IShopRequestDetail, { id }),
  setStatus: (id: string, status: ShopRequestStatus) =>
    run(StatusMutation, 'adminShopRequestStatus', () => null, { id, status }),
  notifyGet: () =>
    run(NotifyQuery, 'adminShopRequestNotifyGet', raw => raw.notify as IShopRequestNotify),
  notifySave: (values: IShopRequestNotify) =>
    run(NotifyMutation, 'adminShopRequestNotifySave', raw => raw.notify as IShopRequestNotify, {
      values,
    }),
  /** One-time download link (60 s); the token goes into the file URL. */
  fileLink: (id: string) =>
    run(FileLinkQuery, 'adminShopRequestFileLink', raw => raw.token as string, { id }),
  remove: (id: string) => run(DeleteMutation, 'adminShopRequestDelete', () => null, { id }),
};
