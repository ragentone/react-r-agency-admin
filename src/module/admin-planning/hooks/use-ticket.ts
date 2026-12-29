import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { PlanningApi } from '../api';
import type { ITicketResult, Values } from '../types';

/** One ticket in the drawer. `onChanged` reloads board and list. */
export const useTicket = (id: string | null, onChanged: () => void) => {
  const { t } = useTranslation('admin-planning');
  const [detail, setDetail] = useState<ITicketResult | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let active = true;
    if (id) void PlanningApi.ticket(id).then(result => active && setDetail(result));
    return () => {
      active = false;
    };
  }, [id]);

  const apply = async (request: Promise<ITicketResult>): Promise<boolean> => {
    setBusy(true);
    const result = await request;
    setBusy(false);
    if (!result.success) {
      toast.error(t('failed'));
      return false;
    }
    setDetail(result);
    onChanged();
    return true;
  };

  return {
    detail,
    busy,
    update: (values: Values) => apply(PlanningApi.updateTicket(id ?? '', values)),
    comment: (text: string, internal: boolean) =>
      apply(PlanningApi.comment(id ?? '', text, internal)),
    toPlan: () => apply(PlanningApi.toPlan(id ?? '')),
  };
};
