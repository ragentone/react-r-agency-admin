import { useCallback, useEffect, useRef, useState } from 'react';

import { AdminReportsApi, type IReportListArgs } from '../api';
import type { IReport, IReportListResult } from '../types';

interface IState {
  /** Request these reports belong to; another key = still loading. */
  key: string;
  reports: IReport[];
  total: number;
  failed: boolean;
}

/** One page of reports. `reports: null` while the first load of a page or filter runs. */
export const useReports = ({ filter, targetId, limit, offset }: IReportListArgs) => {
  const key = [filter, targetId ?? '', limit, offset].join('|');
  const [state, setState] = useState<IState | null>(null);
  const [open, setOpen] = useState(0);
  // Only the latest request may write.
  const request = useRef(0);

  const fetchPage = useCallback(
    () => AdminReportsApi.list({ filter, targetId, limit, offset }),
    [filter, targetId, limit, offset]
  );

  const apply = useCallback(
    (id: number, result: IReportListResult) => {
      if (id !== request.current) return;
      setState({
        key,
        reports: result.reports ?? [],
        total: result.total ?? 0,
        failed: !result.success,
      });
      if (result.success) setOpen(result.open ?? 0);
    },
    [key]
  );

  useEffect(() => {
    const id = ++request.current;
    void fetchPage().then(result => apply(id, result));
    return () => {
      request.current += 1;
    };
  }, [fetchPage, apply]);

  const reload = useCallback(async () => {
    const id = ++request.current;
    apply(id, await fetchPage());
  }, [fetchPage, apply]);

  const current = state?.key === key ? state : null;
  return {
    reports: current && !current.failed ? current.reports : null,
    total: current?.total ?? 0,
    /** Open reports in total, for the tab. */
    open,
    failed: Boolean(current?.failed),
    reload,
  };
};
