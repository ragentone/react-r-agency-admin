import type { IUserRoleDefinition } from '@core/auth/roles/role.manager.ts';
import { cn } from '@ui/lib/utils';
import { Checkbox } from '@ui/shad-cn/components/checkbox.tsx';
import { Check } from 'lucide-react';
import React from 'react';

import { RoleChip } from './RoleChip';

export interface IRolePickerSection {
  key: string;
  label: string;
  items: IUserRoleDefinition[];
}

interface IProps {
  sections: IRolePickerSection[];
  selected: string[];
  mode: 'multiple' | 'single';
  saving: boolean;
  onToggle: (role: string) => void;
  text: (value: string | undefined) => string;
}

/** Roles grouped by app: checkboxes (several) or radio dots (one). */
export const RolePickerList: React.FC<IProps> = ({
  sections,
  selected,
  mode,
  saving,
  onToggle,
  text,
}) => (
  <div className="flex flex-col">
    {sections.map(section => (
      <section key={section.key} aria-labelledby={`role-group-${section.key}`}>
        <h3
          id={`role-group-${section.key}`}
          className="px-1 pt-4 pb-1.5 text-caption font-semibold tracking-wide text-muted-foreground uppercase"
        >
          {section.label}
        </h3>
        <ul
          role={mode === 'single' ? 'radiogroup' : 'group'}
          aria-label={section.label}
          className="divide-y divide-border/50 overflow-hidden rounded-xl border border-border/50"
        >
          {section.items.map(item => {
            const active = selected.includes(item.role);
            const id = `role-pick-${item.role.replace(/[^a-z0-9]/gi, '-')}`;
            const detail = text(item.description);
            return (
              <li key={item.role}>
                <label
                  htmlFor={id}
                  className={cn(
                    'flex min-h-16 cursor-pointer items-start gap-3 px-4 py-3 transition-colors active:bg-foreground/[0.06]',
                    active ? 'bg-foreground/[0.04]' : 'hover:bg-foreground/[0.03]'
                  )}
                >
                  {mode === 'multiple' ? (
                    <Checkbox
                      id={id}
                      checked={active}
                      onCheckedChange={() => onToggle(item.role)}
                      disabled={saving}
                      className="mt-0.5 size-5 shrink-0"
                    />
                  ) : (
                    <button
                      id={id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => onToggle(item.role)}
                      disabled={saving}
                      className={cn(
                        'mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border transition-colors',
                        active
                          ? 'border-foreground bg-foreground text-background'
                          : 'border-foreground/40'
                      )}
                    >
                      {active && <Check className="size-3" aria-hidden="true" />}
                    </button>
                  )}
                  <span className="flex min-w-0 flex-1 flex-col items-start gap-1">
                    <span className="text-body leading-5 font-semibold">
                      {text(item.label) || item.role}
                    </span>
                    {detail && (
                      <span className="text-caption leading-4 text-muted-foreground">{detail}</span>
                    )}
                    <RoleChip role={item.role} size="sm" />
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      </section>
    ))}
  </div>
);
