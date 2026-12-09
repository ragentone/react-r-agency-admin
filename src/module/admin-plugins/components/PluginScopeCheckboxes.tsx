import { AdminCheckBox } from '@ui/admin-kit';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { PluginScope } from '../types';

export const PLUGIN_SCOPE_OPTIONS: PluginScope[] = ['frontend', 'admin'];

interface IPluginScopeCheckboxesProps {
  value: PluginScope[];
  onChange: (next: PluginScope[]) => void;
  disabled?: boolean;
}

/** One checkbox per scope. The last checked scope cannot be unchecked, so one always stays selected. */
export const PluginScopeCheckboxes: React.FC<IPluginScopeCheckboxesProps> = ({
  value,
  onChange,
  disabled,
}) => {
  const { t } = useTranslation('admin-plugins');

  const toggle = (option: PluginScope, checked: boolean) => {
    if (checked) {
      if (!value.includes(option)) onChange([...value, option]);
      return;
    }
    const next = value.filter(item => item !== option);
    if (next.length > 0) onChange(next);
  };

  return (
    <div className="flex flex-col gap-2">
      {PLUGIN_SCOPE_OPTIONS.map(option => (
        <div key={option} className="rounded-md border border-border/50 px-3">
          <AdminCheckBox
            checked={value.includes(option)}
            disabled={disabled}
            onChange={next => toggle(option, next)}
            label={t(`plugins.create.scope.${option}`)}
          />
        </div>
      ))}
    </div>
  );
};
