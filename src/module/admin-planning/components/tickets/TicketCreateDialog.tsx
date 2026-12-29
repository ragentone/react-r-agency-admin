import { LazyHtmlEditor } from '@core/editor/html/lazy.html-editor.tsx';
import { AdminFileUpload, AdminInput } from '@ui/admin-kit';
import { AppDialog } from '@ui/components/AppDialog.tsx';
import { Button } from '@ui/shad-cn/components/button.tsx';
import { AlignLeft, CalendarDays, Image as ImageIcon, Plus, Type } from 'lucide-react';
import React, { useId, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { RICH_FEATURES, RICH_HEADINGS, RICH_MAX } from '../../const';
import { useScreenshotCrop } from '../../hooks/use-screenshot-crop';
import type { IPerson, TicketStatus, Values } from '../../types';
import { CreateFields } from './CreateFields';
import { DueField } from './DueField';
import { FieldLabel } from './FieldLabel';
import { ScreenshotPreview } from './ScreenshotPreview';

const IMAGE_TYPES = { 'image/png': [], 'image/jpeg': [], 'image/webp': [] };

const EMPTY = {
  title: '',
  description: '',
  kind: 'task',
  priority: 'normal',
  area: 'none',
  assigneeId: 'none',
  image: '',
  dueDate: '',
};

export const TicketCreateDialog: React.FC<{
  open: boolean;
  /** Column the ticket starts in. */
  status: TicketStatus;
  admins: IPerson[];
  onCreate: (values: Values) => Promise<boolean>;
  onClose: () => void;
}> = ({ open, status, admins, onCreate, onClose }) => {
  const { t } = useTranslation('admin-planning');
  const [values, setValues] = useState(EMPTY);
  const [busy, setBusy] = useState(false);
  const formId = useId();
  const valid = Boolean(values.title.trim());
  const set = (patch: Partial<typeof EMPTY>) => setValues(current => ({ ...current, ...patch }));
  const crop = useScreenshotCrop(image => set({ image }));
  // A new upload field per pick, so its file list starts empty again.
  const [round, setRound] = useState(0);
  const pick = (file: File | undefined) => {
    if (!file) return;
    setRound(current => current + 1);
    void crop.pick(file);
  };

  const save = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!valid || busy) return;
    setBusy(true);
    const none = (value: string) => (value === 'none' ? '' : value);
    const ok = await onCreate({
      ...values,
      status,
      area: none(values.area),
      assigneeId: none(values.assigneeId),
    });
    setBusy(false);
    if (ok) onClose();
  };

  return (
    <AppDialog
      size="lg"
      open={open}
      onOpenChange={next => !next && !busy && onClose()}
      title={t('ticket.new')}
      footer={
        <Button type="submit" form={formId} size="xl" disabled={!valid} isLoading={busy}>
          <Plus aria-hidden />
          {t('ticket.create')}
        </Button>
      }
    >
      <form id={formId} noValidate onSubmit={save} className="flex flex-col gap-4 p-4">
        <FieldLabel icon={Type} text={t('field.title')} />
        <AdminInput
          aria-label={t('field.title')}
          placeholder={t('field.title')}
          required
          autoFocus
          maxLength={200}
          value={values.title}
          onChange={event => set({ title: event.target.value })}
        />
        <div className="flex flex-col gap-2">
          <FieldLabel icon={AlignLeft} text={t('field.description')} />
          {/* Inline on every screen: no drawer inside the dialog. */}
          <LazyHtmlEditor
            value={values.description}
            onChange={description => set({ description })}
            features={RICH_FEATURES}
            headingLevels={RICH_HEADINGS}
            maxLength={RICH_MAX}
            className="rounded-xl"
          />
        </div>
        <CreateFields values={values} admins={admins} onChange={set} />
        <FieldLabel icon={CalendarDays} text={t('field.due')} />
        <DueField
          label={t('field.due')}
          value={values.dueDate}
          className="rounded-xl"
          onChange={dueDate => set({ dueDate })}
        />
        <FieldLabel icon={ImageIcon} text={t('field.screenshot')} />
        {values.image ? (
          <ScreenshotPreview image={values.image} onRemove={() => set({ image: '' })} />
        ) : (
          <AdminFileUpload
            key={round}
            accept={IMAGE_TYPES}
            onFilesChange={files => pick(files[0])}
          />
        )}
      </form>
      {crop.dialog}
    </AppDialog>
  );
};
