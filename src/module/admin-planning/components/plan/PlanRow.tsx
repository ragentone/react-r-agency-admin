import React from 'react';
import { useTranslation } from 'react-i18next';

import { AREA_ICONS } from '../../icons';
import { type IPlanItem, PLAN_STEPS } from '../../types';

export const PlanRow: React.FC<{ item: IPlanItem; deploy: boolean; onOpen: () => void }> = ({
  item,
  deploy,
  onOpen,
}) => {
  const { t } = useTranslation('admin-planning');
  const step = [...PLAN_STEPS].reverse().find(key => item[key]);
  const Area = AREA_ICONS[item.area];
  return (
    <li className="border-b border-border/50 last:border-b-0">
      <button
        type="button"
        onClick={onOpen}
        className="flex w-full cursor-pointer flex-col gap-0.5 p-3 text-left hover:bg-muted/40"
      >
        <span className="text-sm font-medium wrap-break-word">{item.title}</span>
        <span className="flex items-center gap-1 text-xs text-muted-foreground">
          <Area aria-hidden className="size-3.5" />
          {t(`area.${item.area}`)} · {t(`kind.${item.kind}`)}
          {step && ` · ${t(`step.${step}`)}`}
        </span>
        {deploy && item.deployNote && (
          <span className="text-sm whitespace-pre-wrap">{item.deployNote}</span>
        )}
      </button>
    </li>
  );
};
