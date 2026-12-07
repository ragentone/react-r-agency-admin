import { Badge } from '@ui/shad-cn/components/badge.tsx';
import { Button } from '@ui/shad-cn/components/button.tsx';
import { Input } from '@ui/shad-cn/components/input.tsx';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { ShopCustomerApi } from '../customer.api';
import type { IShopCustomerDetail } from '../customer.types';

/** Name and phone are editable, the e-mail stays fixed. */
export const ShopCustomerProfile = ({
  detail,
  onSaved,
}: {
  detail: IShopCustomerDetail;
  onSaved: () => void;
}) => {
  const { t } = useTranslation('shop');
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState({ name: '', phone: '' });
  const [saving, setSaving] = useState(false);

  const startEdit = () => {
    setDraft({ name: detail.name, phone: detail.phone });
    setEditing(true);
  };

  const save = async () => {
    setSaving(true);
    const result = await ShopCustomerApi.save(detail.id, draft);
    setSaving(false);
    if (!result.ok) {
      toast.error(t(result.error ?? 'error.unknown'));
      return;
    }
    setEditing(false);
    onSaved();
  };

  return (
    <div className="flex flex-col gap-5 text-body">
      {editing ? (
        <form
          className="flex flex-col gap-3"
          onSubmit={event => {
            event.preventDefault();
            void save();
          }}
        >
          <label className="flex flex-col gap-1">
            <span className="text-muted-foreground">{t('customers.fields.name')}</span>
            <Input
              value={draft.name}
              maxLength={80}
              onChange={event => setDraft(previous => ({ ...previous, name: event.target.value }))}
              className="h-10 rounded-md border-border/50"
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-muted-foreground">{t('customers.fields.phone')}</span>
            <Input
              value={draft.phone}
              maxLength={40}
              onChange={event => setDraft(previous => ({ ...previous, phone: event.target.value }))}
              className="h-10 rounded-md border-border/50"
            />
          </label>
          <p className="text-xs text-muted-foreground">{t('customers.fields.emailFixed')}</p>
          <div className="flex gap-2">
            <Button type="submit" disabled={saving || !draft.name.trim()} isLoading={saving}>
              {t('customers.save')}
            </Button>
            <Button type="button" variant="outline" className="border-border/50" onClick={() => setEditing(false)}>
              {t('customers.cancel')}
            </Button>
          </div>
        </form>
      ) : (
        <Button variant="outline" size="sm" className="self-start border-border/50" onClick={startEdit}>
          {t('customers.edit')}
        </Button>
      )}
      <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2">
        <dt className="text-muted-foreground">{t('customers.fields.email')}</dt>
        <dd className="break-all">{detail.email}</dd>
        <dt className="text-muted-foreground">{t('customers.fields.phone')}</dt>
        <dd>{detail.phone || '–'}</dd>
        <dt className="text-muted-foreground">{t('customers.fields.account')}</dt>
        <dd>
          {detail.account ? (
            <Badge variant="outline" className="border-border/50">
              {t('customers.account')}
            </Badge>
          ) : (
            t('customers.guest')
          )}
        </dd>
      </dl>
    </div>
  );
};
