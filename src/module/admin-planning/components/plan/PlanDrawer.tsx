import {
  AdminButton,
  AdminConfirm,
  AdminDetailDrawer,
  AdminInput,
  AdminSelect,
  AdminTextArea,
} from '@ui/admin-kit';
import { Copy, Trash2 } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { DEV_AREAS, type IPlanItem, PLAN_KINDS, PLAN_STAGES, type Values } from '../../types';
import { planBrief } from '../../utils/brief';
import { PlanProgress } from './PlanProgress';

interface IPlanDrawerProps {
  open: boolean;
  item: IPlanItem;
  onSave: (values: Values) => Promise<boolean>;
  onRemove: () => Promise<void>;
  onClose: () => void;
}

/** One planning item; selects save at once, texts when the field is left. */
export const PlanDrawer: React.FC<IPlanDrawerProps> = ({
  open,
  item,
  onSave,
  onRemove,
  onClose,
}) => {
  const { t } = useTranslation('admin-planning');
  const [title, setTitle] = useState(item.title);
  const [note, setNote] = useState(item.note);
  const [deployNote, setDeployNote] = useState(item.deployNote);
  const [confirm, setConfirm] = useState(false);
  const select = (key: 'stage' | 'area' | 'kind', values: readonly string[]) => (
    <AdminSelect
      label={t(`field.${key}`)}
      value={item[key]}
      options={values.map(value => ({ value, label: t(`${key}.${value}`) }))}
      onChange={value => void onSave({ [key]: value })}
    />
  );
  const copy = () =>
    navigator.clipboard.writeText(planBrief(item)).then(
      () => toast.success(t('plan.copied')),
      () => toast.error(t('failed'))
    );

  return (
    <>
      <AdminDetailDrawer
        narrow
        open={open}
        onOpenChange={next => !next && onClose()}
        title={t('plan.one')}
        loaded
        secondaryAction={
          <AdminButton type="button" variant="ghost" onClick={() => setConfirm(true)}>
            <Trash2 aria-hidden />
            {t('delete')}
          </AdminButton>
        }
      >
        <div className="flex flex-col gap-4">
          <AdminInput
            label={t('field.title')}
            value={title}
            maxLength={200}
            onChange={event => setTitle(event.target.value)}
            onBlur={() => title.trim() && title !== item.title && void onSave({ title })}
          />
          {select('stage', PLAN_STAGES)}
          {select('area', DEV_AREAS)}
          {select('kind', PLAN_KINDS)}
          <AdminTextArea
            label={t('field.note')}
            value={note}
            maxLength={5000}
            onChange={event => setNote(event.target.value)}
            onBlur={() => note !== item.note && void onSave({ note })}
          />
          <PlanProgress item={item} onSave={onSave} />
          <AdminTextArea
            label={t('field.deployNote')}
            placeholder={t('plan.deployHint')}
            value={deployNote}
            maxLength={500}
            onChange={event => setDeployNote(event.target.value)}
            onBlur={() => deployNote !== item.deployNote && void onSave({ deployNote })}
          />
          <AdminButton type="button" onClick={() => void copy()}>
            <Copy aria-hidden />
            {t('plan.copy')}
          </AdminButton>
        </div>
      </AdminDetailDrawer>
      <AdminConfirm
        open={confirm}
        onOpenChange={setConfirm}
        title={t('plan.deleteTitle')}
        description={t('deleteText')}
        confirmLabel={t('delete')}
        destructive
        onConfirm={async () => {
          await onRemove();
          onClose();
        }}
      />
    </>
  );
};
