import { AdminSearchSelect } from '@ui/admin-kit';
import { Flag, LayoutGrid, Tag, UserRound } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { DEV_AREAS, type IPerson, TICKET_KINDS, TICKET_PRIORITIES } from '../../types';
import { CompactSelect } from './CompactSelect';
import { FieldLabel } from './FieldLabel';
import { optionLabel } from './option.label';

interface ICreateValues {
  kind: string;
  priority: string;
  area: string;
  assigneeId: string;
}

/** Type, priority, area and assignee of a new ticket, with icons. */
export const CreateFields: React.FC<{
  values: ICreateValues;
  admins: IPerson[];
  onChange: (patch: Partial<ICreateValues>) => void;
}> = ({ values, admins, onChange }) => {
  const { t } = useTranslation('admin-planning');
  const select = (
    key: 'kind' | 'priority' | 'area',
    icon: React.ElementType,
    list: readonly string[]
  ) => (
    <div className="flex flex-col gap-4">
      <FieldLabel icon={icon} text={t(`field.${key}`)} />
      <CompactSelect
        label={t(`field.${key}`)}
        value={values[key]}
        className="h-12 rounded-xl px-3 text-base"
        options={list.map(value => ({
          value,
          label: optionLabel(key, value, t(`${key}.${value}`)),
        }))}
        onChange={value => onChange({ [key]: value })}
      />
    </div>
  );

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {select('kind', Tag, TICKET_KINDS)}
      {select('priority', Flag, TICKET_PRIORITIES)}
      {select('area', LayoutGrid, ['none', ...DEV_AREAS])}
      <div className="flex flex-col gap-4">
        <FieldLabel icon={UserRound} text={t('field.assignee')} />
        <AdminSearchSelect
          aria-label={t('field.assignee')}
          value={values.assigneeId}
          options={[
            { value: 'none', label: t('unassigned') },
            ...admins.map(admin => ({ value: admin.id, label: admin.alias })),
          ]}
          onChange={assigneeId => onChange({ assigneeId })}
        />
      </div>
    </div>
  );
};
