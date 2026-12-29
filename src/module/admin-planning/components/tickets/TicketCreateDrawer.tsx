import { AdminDetailDrawer, AdminHtmlEditor, AdminInput, AdminSelect } from '@ui/admin-kit';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { RICH_FEATURES, RICH_HEADINGS, RICH_MAX } from '../../const';
import { DEV_AREAS, type IPerson, TICKET_KINDS, TICKET_PRIORITIES, type Values } from '../../types';
import { toScreenshot } from '../../utils/image';

const EMPTY = {
  title: '',
  description: '',
  kind: 'task',
  priority: 'normal',
  area: 'none',
  assigneeId: 'none',
  image: '',
};

export const TicketCreateDrawer: React.FC<{
  open: boolean;
  admins: IPerson[];
  onCreate: (values: Values) => Promise<boolean>;
  onClose: () => void;
}> = ({ open, admins, onCreate, onClose }) => {
  const { t } = useTranslation('admin-planning');
  const [values, setValues] = useState(EMPTY);
  const [busy, setBusy] = useState(false);
  const set = (patch: Partial<typeof EMPTY>) => setValues(current => ({ ...current, ...patch }));
  const options = (list: readonly string[], prefix: string) =>
    list.map(item => ({ value: item, label: t(`${prefix}.${item}`) }));

  const pick = async (file: File | undefined) => {
    if (!file) return set({ image: '' });
    const image = await toScreenshot(file);
    if (!image) toast.error(t('imageFailed'));
    set({ image: image ?? '' });
  };

  const save = async () => {
    setBusy(true);
    const none = (value: string) => (value === 'none' ? '' : value);
    const ok = await onCreate({
      ...values,
      area: none(values.area),
      assigneeId: none(values.assigneeId),
    });
    setBusy(false);
    if (ok) onClose();
  };

  return (
    <AdminDetailDrawer
      narrow
      open={open}
      onOpenChange={next => !next && !busy && onClose()}
      title={t('ticket.new')}
      loaded
      busy={busy}
      dirty
      valid={Boolean(values.title.trim())}
      saveLabel={t('ticket.create')}
      onSave={save}
    >
      <div className="flex flex-col gap-4">
        <AdminInput
          label={t('field.title')}
          required
          autoFocus
          maxLength={200}
          value={values.title}
          onChange={event => set({ title: event.target.value })}
        />
        <AdminHtmlEditor
          label={t('field.description')}
          value={values.description}
          onChange={description => set({ description })}
          features={RICH_FEATURES}
          headingLevels={RICH_HEADINGS}
          maxLength={RICH_MAX}
        />
        <AdminSelect
          label={t('field.kind')}
          value={values.kind}
          options={options(TICKET_KINDS, 'kind')}
          onChange={kind => set({ kind })}
        />
        <AdminSelect
          label={t('field.priority')}
          value={values.priority}
          options={options(TICKET_PRIORITIES, 'priority')}
          onChange={priority => set({ priority })}
        />
        <AdminSelect
          label={t('field.area')}
          value={values.area}
          options={options(['none', ...DEV_AREAS], 'area')}
          onChange={area => set({ area })}
        />
        <AdminSelect
          label={t('field.assignee')}
          searchable
          value={values.assigneeId}
          options={[
            { value: 'none', label: t('unassigned') },
            ...admins.map(admin => ({ value: admin.id, label: admin.alias })),
          ]}
          onChange={assigneeId => set({ assigneeId })}
        />
        <AdminInput
          label={t('field.screenshot')}
          type="file"
          accept="image/*"
          onChange={event => void pick(event.target.files?.[0])}
        />
        {values.image && (
          <img src={values.image} alt="" className="rounded-xl border border-border/50" />
        )}
      </div>
    </AdminDetailDrawer>
  );
};
