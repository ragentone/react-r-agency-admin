import { Tabs, TabsContent } from '@ui/shad-cn/components/tabs.tsx';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { AdminPage } from '../../admin/ui/AdminPage';
import { AdminTabsBar } from '../../admin/ui/AdminTabsBar';
import { useDebounced } from '../hooks/use.shop.debounce';
import { useShopOrders } from '../hooks/use.shop.orders';
import { useShopSales } from '../hooks/use.shop.sales';
import { ShopOfferApi } from '../offer.api';
import { SHOP_PAYMENT_STATUSES } from '../offer.types';
import { ShopOrderApi } from '../order.api';
import { type IShopOrderRow, SHOP_ORDER_STATUSES, type ShopOrderStatus } from '../order.types';
import {
  type IShopSaleRow,
  SHOP_SALE_DELIVERY_STATUSES,
  SHOP_SALE_PAYMENT_STATUSES,
  SHOP_SALE_STATUSES,
} from '../sale.types';
import { ShopOrderDrawer } from './ShopOrderDrawer';
import { type IShopFilterField, ShopOrderFilters } from './ShopOrderFilters';
import { ShopOrderTable } from './ShopOrderTable';
import { ShopPagination } from './ShopPagination';
import { ShopRequestArea } from './ShopRequestArea';
import { ShopSaleDrawer } from './ShopSaleDrawer';
import { ShopSaleTable } from './ShopSaleTable';
import { ShopSearchInput } from './ShopSearchInput';
import { type IShopSort, nextSort } from './ShopSortHead';

type OrderTab = 'sales' | 'requests' | 'orders';
type Edit<T> = { id: string | null; open: boolean; row: T | null };
type Filter = Record<string, string>;

const filtered = (filter: Filter) => Object.values(filter).some(value => value && value !== 'all');

/** `/admin/shop/orders`: shop orders and accepted offers as tables, filtered; details open in a drawer. */
export const ShopOrderArea: React.FC = () => {
  const { t } = useTranslation('shop');
  const [tab, setTab] = useState<OrderTab>('sales');
  const [sale, setSale] = useState<Edit<IShopSaleRow>>({ id: null, open: false, row: null });
  const [order, setOrder] = useState<Edit<IShopOrderRow>>({ id: null, open: false, row: null });
  const [saleFilter, setSaleFilter] = useState<Filter>({});
  const [orderFilter, setOrderFilter] = useState<Filter>({});
  const [saleSort, setSaleSort] = useState<IShopSort>({ by: 'date', dir: 'desc' });
  const [orderSort, setOrderSort] = useState<IShopSort>({ by: 'order', dir: 'desc' });
  const [saleSearchText, setSaleSearchText] = useState('');
  const [orderSearchText, setOrderSearchText] = useState('');
  const saleSearch = useDebounced(saleSearchText);
  const orderSearch = useDebounced(orderSearchText);
  const [salePage, setSalePage] = useState({ page: 1, size: 25 });
  const [orderPage, setOrderPage] = useState({ page: 1, size: 25 });
  const sales = useShopSales({
    ...saleFilter,
    search: saleSearch,
    sortBy: saleSort.by,
    sortDir: saleSort.dir,
    page: String(salePage.page),
    pageSize: String(salePage.size),
  });
  const orders = useShopOrders({
    ...orderFilter,
    search: orderSearch,
    sortBy: orderSort.by,
    sortDir: orderSort.dir,
    page: String(orderPage.page),
    pageSize: String(orderPage.size),
  });

  // The row snapshot keeps the drawer open when a change moves the row out of the filter.
  const saleRow = sales.rows?.find(row => row.id === sale.id) ?? sale.row;
  const orderRow = orders.rows?.find(row => row.id === order.id) ?? order.row;
  const saleFields: IShopFilterField[] = [
    {
      key: 'status',
      label: t('sales.statusLabel'),
      options: SHOP_SALE_STATUSES.map(value => ({ value, label: t(`sales.status.${value}`) })),
    },
    {
      key: 'payment',
      label: t('sales.paymentLabel'),
      options: SHOP_SALE_PAYMENT_STATUSES.map(value => ({
        value,
        label: t(`sales.payment.${value}`),
      })),
    },
    {
      key: 'delivery',
      label: t('sales.deliveryLabel'),
      options: SHOP_SALE_DELIVERY_STATUSES.map(value => ({
        value,
        label: t(`sales.delivery.${value}`),
      })),
    },
  ];
  const orderFields: IShopFilterField[] = [
    {
      key: 'status',
      label: t('orders.statusLabel'),
      options: SHOP_ORDER_STATUSES.map(value => ({ value, label: t(`orders.status.${value}`) })),
    },
    {
      key: 'payment',
      label: t('offer.payment.label'),
      options: SHOP_PAYMENT_STATUSES.map(value => ({ value, label: t(`offer.payment.${value}`) })),
    },
  ];

  const saveSale = async (changes: Partial<Record<'status' | 'payment' | 'delivery', string>>) => {
    if (!sale.id) return { ok: false, error: 'error.unknown' };
    for (const [field, value] of Object.entries(changes) as [
      'status' | 'payment' | 'delivery',
      string,
    ][]) {
      const result = await sales.update(sale.id, field, value);
      if (!result.ok) return result;
    }
    return { ok: true };
  };

  const saveOrder = async (changes: Partial<Record<'status' | 'payment', string>>) => {
    if (!order.id) return { ok: false, error: 'error.unknown' };
    for (const [field, value] of Object.entries(changes) as ['status' | 'payment', string][]) {
      const result =
        field === 'status'
          ? await ShopOrderApi.setStatus(order.id, value as ShopOrderStatus)
          : await ShopOfferApi.payment(order.id, value);
      if (!result.ok) {
        orders.reload();
        return result;
      }
    }
    orders.reload();
    return { ok: true };
  };

  return (
    <AdminPage slot="admin-shop-orders">
      <Tabs
        value={tab}
        onValueChange={value => setTab(value as OrderTab)}
        className="flex flex-col gap-4"
      >
        <AdminTabsBar
          label={t('orders.tabsLabel')}
          fill={true}
          tabs={[
            { value: 'sales', label: t('sales.title'), count: sales.rows?.length },
            { value: 'requests', label: t('requests.title') },
            { value: 'orders', label: t('orders.offersTitle'), count: orders.rows?.length },
          ]}
        />
        <TabsContent value="sales" className="mt-0 flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <ShopSearchInput
              value={saleSearchText}
              onChange={value => {
                setSaleSearchText(value);
                setSalePage(previous => ({ ...previous, page: 1 }));
              }}
            />
            <ShopOrderFilters
              fields={saleFields}
              values={saleFilter}
              onChange={(key, value) => {
                setSaleFilter(previous => ({ ...previous, [key]: value }));
                setSalePage(previous => ({ ...previous, page: 1 }));
              }}
            />
          </div>
          <ShopSaleTable
            rows={sales.rows}
            filtered={filtered(saleFilter)}
            sort={saleSort}
            onSort={column => {
              setSaleSort(current => nextSort(current, column));
              setSalePage(previous => ({ ...previous, page: 1 }));
            }}
            error={sales.error}
            reload={sales.reload}
            onOpen={id =>
              setSale({ id, open: true, row: sales.rows?.find(row => row.id === id) ?? null })
            }
          />
          {sales.rows && (
            <ShopPagination
              page={salePage.page}
              size={salePage.size}
              total={sales.total}
              onPage={page => setSalePage(previous => ({ ...previous, page }))}
              onSize={size => setSalePage({ page: 1, size })}
            />
          )}
        </TabsContent>
        <TabsContent value="requests" className="mt-0">
          <ShopRequestArea />
        </TabsContent>
        <TabsContent value="orders" className="mt-0 flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <ShopSearchInput
              value={orderSearchText}
              onChange={value => {
                setOrderSearchText(value);
                setOrderPage(previous => ({ ...previous, page: 1 }));
              }}
            />
            <ShopOrderFilters
              fields={orderFields}
              values={orderFilter}
              onChange={(key, value) => {
                setOrderFilter(previous => ({ ...previous, [key]: value }));
                setOrderPage(previous => ({ ...previous, page: 1 }));
              }}
            />
          </div>
          <ShopOrderTable
            rows={orders.rows}
            filtered={filtered(orderFilter)}
            sort={orderSort}
            onSort={column => {
              setOrderSort(current => nextSort(current, column));
              setOrderPage(previous => ({ ...previous, page: 1 }));
            }}
            error={orders.error}
            reload={orders.reload}
            onOpen={id =>
              setOrder({ id, open: true, row: orders.rows?.find(row => row.id === id) ?? null })
            }
          />
          {orders.rows && (
            <ShopPagination
              page={orderPage.page}
              size={orderPage.size}
              total={orders.total}
              onPage={page => setOrderPage(previous => ({ ...previous, page }))}
              onSize={size => setOrderPage({ page: 1, size })}
            />
          )}
        </TabsContent>
      </Tabs>
      <ShopSaleDrawer
        sale={saleRow}
        open={sale.open}
        onOpenChange={open => setSale(previous => ({ ...previous, open }))}
        onSave={saveSale}
      />
      <ShopOrderDrawer
        order={orderRow}
        open={order.open}
        onOpenChange={open => setOrder(previous => ({ ...previous, open }))}
        onSave={saveOrder}
      />
    </AdminPage>
  );
};
