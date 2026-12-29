import { AdminCheckBox } from '@ui/admin-kit';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { type IPlanItem, PLAN_CHECKS, PLAN_STEPS, type Values } from '../../types';

/** Maturity (built → deployed) and the test checklist. */
export const PlanProgress: React.FC<{
  item: IPlanItem;
  onSave: (values: Values) => Promise<boolean>;
}> = ({ item, onSave }) => {
  const { t } = useTranslation('admin-planning');
  return (
    <div className="grid grid-cols-2 gap-3 rounded-xl border border-border/50 p-3">
      <div>
        <h3 className="text-sm font-semibold">{t('plan.maturity')}</h3>
        {PLAN_STEPS.map(step => (
          <AdminCheckBox
            key={step}
            label={t(`step.${step}`)}
            checked={item[step]}
            onChange={checked => void onSave({ [step]: checked })}
          />
        ))}
      </div>
      <div>
        <h3 className="text-sm font-semibold">{t('plan.test')}</h3>
        {PLAN_CHECKS.map(check => (
          <AdminCheckBox
            key={check}
            label={t(`check.${check}`)}
            checked={item.checks.includes(check)}
            onChange={checked =>
              void onSave({
                checks: checked
                  ? [...item.checks, check]
                  : item.checks.filter(value => value !== check),
              })
            }
          />
        ))}
      </div>
    </div>
  );
};
