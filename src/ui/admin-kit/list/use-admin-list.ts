import { useCallback, useState } from 'react';

import { ADMIN_DEFAULT_PAGE_SIZE } from '../const';
import { useDebounced } from './use-debounced';

export interface IAdminListQuery {
  page: number;
  size: number;
  /** Debounced search text, ready for the request. */
  search: string;
}

/**
 * State of a searchable, paged admin list with a detail drawer:
 * search text (debounced), page, page size and which row is open.
 * The data itself stays with the caller: `useMyRows(list.query)`.
 */
export const useAdminList = (initialSize = ADMIN_DEFAULT_PAGE_SIZE) => {
  const [searchText, setSearchText] = useState('');
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(initialSize);
  const [openId, setOpenId] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const search = useDebounced(searchText);

  const changeSearch = useCallback((value: string) => {
    setSearchText(value);
    setPage(1);
  }, []);
  const changeSize = useCallback((value: number) => {
    setSize(value);
    setPage(1);
  }, []);
  const resetPage = useCallback(() => setPage(1), []);
  const open = useCallback((id: string | null) => {
    setOpenId(id);
    setIsOpen(true);
  }, []);

  const query: IAdminListQuery = { page, size, search };
  return {
    query,
    searchProps: { value: searchText, onChange: changeSearch },
    /** Props for `AdminPager`; the total comes from the loaded data. */
    pagerProps: (total: number) => ({ page, size, total, onPage: setPage, onSize: changeSize }),
    /** Props for the detail drawer. Give the drawer `key={drawerKey}` so its state is per row. */
    drawerProps: { id: openId, open: isOpen, onOpenChange: setIsOpen },
    drawerKey: openId ?? '',
    /** Back to page 1, e.g. after a filter changed. */
    resetPage,
    open,
  };
};
