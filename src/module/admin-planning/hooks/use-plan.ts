import { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { PlanningApi } from '../api';
import type { IPlanItem, Values } from '../types';

/** The planning items; `items: null` while loading. */
export const usePlan = () => {
  const { t } = useTranslation('admin-planning');
  const [items, setItems] = useState<IPlanItem[] | null>(null);
  const [failed, setFailed] = useState(false);

  const reload = useCallback(
    () =>
      PlanningApi.plan().then(result => {
        setFailed(!result.success);
        if (result.success) setItems(result.items ?? []);
      }),
    []
  );

  useEffect(() => {
    void reload();
  }, [reload]);

  const save = async (id: string | null, values: Values): Promise<boolean> => {
    const result = await PlanningApi.savePlan(id, values);
    const item = result.item;
    if (!result.success || !item) {
      toast.error(t(result.error === 'now_full' ? 'plan.nowFull' : 'failed'));
      return false;
    }
    setItems(rows => [item, ...(rows ?? []).filter(row => row.id !== item.id)]);
    return true;
  };

  const remove = async (id: string) => {
    const result = await PlanningApi.removePlan(id);
    if (!result.success) toast.error(t('failed'));
    else setItems(rows => rows?.filter(row => row.id !== id) ?? rows);
  };

  return { items, failed, reload, save, remove };
};
