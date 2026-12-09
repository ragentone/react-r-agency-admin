import {
  AdminButton,
  AdminConfirm,
  AdminDetailDrawer,
  AdminInput,
  AdminKeyValue,
  AdminStatusBadge,
  AdminSwitch,
  AdminTextArea,
  useDirtyForm,
} from '@ui/admin-kit';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import type { IKitRow } from './kit.demo.data';
import { KIT_TONE } from './kit.tone';

interface IKitRowDrawerProps {
  row: IKitRow | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

/** Detail drawer with tabs: save only after a change, confirm before deleting. Remount per row. */
export const KitRowDrawer: React.FC<IKitRowDrawerProps> = ({ row, open, onOpenChange }) => {
  const { t } = useTranslation('admin-kit');
  const [saved, setSaved] = useState(row);
  const [busy, setBusy] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const form = useDirtyForm(saved);
  const values = form.values;

  const save = async () => {
    if (!values) return;
    setBusy(true);
    await new Promise(resolve => window.setTimeout(resolve, 600));
    setSaved(values);
    form.reset();
    setBusy(false);
    toast.success(t('list.saved'));
  };

  return (
    <>
      <AdminDetailDrawer
        open={open}
        onOpenChange={onOpenChange}
        title={saved?.name ?? t('list.title')}
        description={saved?.email}
        loaded={!!values}
        onSave={save}
        dirty={form.dirty}
        valid={!!values?.name.trim()}
        busy={busy}
        tabs={
          values
            ? [
                {
                  value: 'profile',
                  label: t('list.profile'),
                  content: (
                    <div className="flex flex-col gap-4">
                      <AdminInput
                        label={t('fields.name')}
                        value={values.name}
                        onChange={event => form.set({ name: event.target.value })}
                        error={values.name.trim() ? null : t('fields.errorText')}
                        required
                      />
                      <AdminTextArea
                        label={t('fields.message')}
                        value={values.note}
                        maxLength={200}
                        onChange={event => form.set({ note: event.target.value })}
                      />
                      <AdminSwitch
                        checked={values.status === 'active'}
                        onChange={on => form.set({ status: on ? 'active' : 'blocked' })}
                        label={t('list.active')}
                      />
                      <AdminButton variant="destructive-outline" onClick={() => setConfirm(true)}>
                        {t('fields.delete')}
                      </AdminButton>
                    </div>
                  ),
                },
                {
                  value: 'info',
                  label: t('list.info'),
                  count: values.requests,
                  content: (
                    <AdminKeyValue
                      items={[
                        { label: t('list.email'), value: values.email },
                        {
                          label: t('list.status'),
                          value: (
                            <AdminStatusBadge
                              tone={KIT_TONE[values.status]}
                              label={t(`status.${values.status}`)}
                            />
                          ),
                        },
                        { label: t('list.requests'), value: values.requests },
                      ]}
                    />
                  ),
                },
              ]
            : undefined
        }
      />
      <AdminConfirm
        open={confirm}
        onOpenChange={setConfirm}
        title={t('list.confirmTitle')}
        description={t('list.confirmText')}
        confirmLabel={t('fields.delete')}
        destructive
        onConfirm={() => {
          toast.success(t('list.deleted'));
          onOpenChange(false);
        }}
      />
    </>
  );
};
