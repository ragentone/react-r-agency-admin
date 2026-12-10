import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from '@ui/shad-cn/components/empty.tsx';

import { AdminPanel } from '../page/AdminPanel';
import type { IAdminTableRows } from './admin-table.types';
import { AdminLoadState } from './AdminLoadState';
import { AdminTableGrid } from './AdminTableGrid';

interface IAdminDataTableProps<T> extends Omit<IAdminTableRows<T>, 'rows'> {
  /** `null` while loading. */
  rows: T[] | null;
  /** Already translated. */
  error?: string | null;
  onRetry?: () => void;
  empty: { title: string; text?: string };
}

/**
 * List of records: always a table (it scrolls sideways on phones). Handles loading, error and empty.
 * A tap or Enter on a row calls `onOpen`.
 */
export const AdminDataTable = <T,>({
  rows,
  error = null,
  onRetry,
  empty,
  ...table
}: IAdminDataTableProps<T>) => {
  if (!rows) {
    return (
      <AdminPanel flush>
        <AdminLoadState error={error} onRetry={onRetry ?? (() => undefined)} />
      </AdminPanel>
    );
  }
  if (!rows.length) {
    return (
      <AdminPanel>
        <Empty>
          <EmptyHeader>
            <EmptyTitle>{empty.title}</EmptyTitle>
            {empty.text && <EmptyDescription>{empty.text}</EmptyDescription>}
          </EmptyHeader>
        </Empty>
      </AdminPanel>
    );
  }
  return (
    <AdminPanel flush>
      <AdminTableGrid rows={rows} {...table} />
    </AdminPanel>
  );
};
