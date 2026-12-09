import { type IUserRoleDefinition, useUserRoleRegistry } from '@core/auth/roles/role.manager.ts';
import { AdminButton, AdminDetailDrawer, AdminSearchInput } from '@ui/admin-kit';
import React, { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { type IRolePickerSection, RolePickerList } from './RolePickerList';

export interface IRolePickerSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  /** Roles that can be picked. */
  options: IUserRoleDefinition[];
  /** `multiple` = checkboxes (add several), `single` = pick one (change a role). */
  mode?: 'multiple' | 'single';
  /** Pre-selected role (single mode, e.g. the role being changed). */
  initial?: string[];
  /** Label of the confirm button – gets `{{count}}`. */
  confirmLabel: (count: number) => string;
  /** Resolves `true` → the drawer closes. */
  onConfirm: (roles: string[]) => Promise<boolean> | boolean;
  saving?: boolean;
}

/**
 * Role picker as right drawer: search, roles grouped by app, save button at the bottom.
 * Several roles at once in `multiple`.
 */
export const RolePickerSheet: React.FC<IRolePickerSheetProps> = ({
  open,
  onOpenChange,
  title,
  description,
  options,
  mode = 'multiple',
  initial = [],
  confirmLabel,
  onConfirm,
  saving = false,
}) => {
  const { t } = useTranslation('admin-user');
  const { groups, groupOf } = useUserRoleRegistry();
  const [term, setTerm] = useState('');
  const [selected, setSelected] = useState<string[]>(initial);

  // Opened again → fresh selection + search (adjusted during render).
  const [wasOpen, setWasOpen] = useState(open);
  if (wasOpen !== open) {
    setWasOpen(open);
    if (open) {
      setSelected(initial);
      setTerm('');
    }
  }

  const text = (value: string | undefined) => (value ? t(value, { defaultValue: value }) : '');

  const sections = useMemo<IRolePickerSection[]>(() => {
    const needle = term.trim().toLowerCase();
    const map = new Map<string, IUserRoleDefinition[]>();
    options
      .filter(
        item =>
          !needle ||
          item.role.includes(needle) ||
          t(item.label, { defaultValue: item.label }).toLowerCase().includes(needle) ||
          t(item.description ?? '', { defaultValue: item.description ?? '' })
            .toLowerCase()
            .includes(needle)
      )
      .forEach(item => {
        const group = groupOf(item.role);
        map.set(group, [...(map.get(group) ?? []), item]);
      });
    return [...map.entries()].map(([key, items]) => ({
      key,
      label: text(groups[key]?.label) || key,
      items,
    }));
    // `text` depends on `t` only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [options, term, groupOf, groups, t]);

  const toggle = (role: string) => {
    if (saving) return;
    if (mode === 'single') {
      setSelected([role]);
      return;
    }
    setSelected(current =>
      current.includes(role) ? current.filter(item => item !== role) : [...current, role]
    );
  };

  /** Roles picked that are still offered (single mode: unchanged pick = nothing to do). */
  const picked = selected.filter(
    role =>
      options.some(item => item.role === role) && !(mode === 'single' && initial.includes(role))
  );

  const confirm = async () => {
    if (!picked.length || saving) return;
    if (await onConfirm(picked)) onOpenChange(false);
  };

  return (
    <AdminDetailDrawer
      narrow
      open={open}
      onOpenChange={next => !saving && onOpenChange(next)}
      title={title}
      description={description ?? title}
      loaded
      busy={saving}
      dirty={picked.length > 0}
      onSave={() => void confirm()}
      saveLabel={confirmLabel(picked.length)}
    >
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <AdminSearchInput value={term} onChange={setTerm} placeholder={t('rolePicker.search')} />
          {mode === 'multiple' && picked.length > 0 && (
            <AdminButton variant="ghost" disabled={saving} onClick={() => setSelected([])}>
              {t('rolePicker.clear')}
            </AdminButton>
          )}
        </div>
        {sections.length === 0 ? (
          <p className="px-4 py-10 text-center text-body text-muted-foreground">
            {options.length ? t('rolePicker.noMatch') : t('role.allAssigned')}
          </p>
        ) : (
          <RolePickerList
            sections={sections}
            selected={selected}
            mode={mode}
            saving={saving}
            onToggle={toggle}
            text={text}
          />
        )}
      </div>
    </AdminDetailDrawer>
  );
};
