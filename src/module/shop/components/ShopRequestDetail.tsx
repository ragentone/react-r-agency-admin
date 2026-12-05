import React from 'react';
import { useTranslation } from 'react-i18next';

import type { IShopRequestDetail } from '../request.types';

const price = (cents: number | null, locale: string) =>
  cents === null
    ? null
    : (cents / 100).toLocaleString(locale, { style: 'currency', currency: 'EUR' });

/** Contact data, message and positions of one request (read only). */
export const ShopRequestDetail: React.FC<{ request: IShopRequestDetail }> = ({ request }) => {
  const { t, i18n } = useTranslation('shop');
  const contact = [
    { label: t('requests.name'), value: request.customer },
    { label: t('requests.email'), value: request.email },
    { label: t('requests.phone'), value: request.phone },
    { label: t('requests.wishDate'), value: request.wishDate },
  ].filter(row => row.value);

  return (
    <div className="flex flex-col gap-6">
      <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-body">
        {contact.map(row => (
          <React.Fragment key={row.label}>
            <dt className="text-muted-foreground">{row.label}</dt>
            <dd className="min-w-0 break-words font-bold">{row.value}</dd>
          </React.Fragment>
        ))}
      </dl>
      {request.message && (
        <section className="flex flex-col gap-1">
          <h3 className="text-caption font-bold text-muted-foreground">{t('requests.message')}</h3>
          <p className="whitespace-pre-wrap text-body">{request.message}</p>
        </section>
      )}
      <section className="flex flex-col gap-1">
        <h3 className="text-caption font-bold text-muted-foreground">{t('requests.items')}</h3>
        <ul className="flex flex-col divide-y divide-border/50 rounded-xl border border-border/50">
          {request.items.map((item, index) => (
            <li key={`${item.slug}-${index}`} className="flex flex-col gap-1 p-3 text-body">
              <span className="font-bold">
                {item.quantity} × {item.title}
              </span>
              {item.packageName && (
                <span className="text-caption text-muted-foreground">{item.packageName}</span>
              )}
              {item.lines.map(line => (
                <span key={line.label} className="text-caption text-muted-foreground">
                  {line.label}: {line.value}
                </span>
              ))}
              <span className="text-caption tabular-nums">
                {price(item.estimate, i18n.language) ?? t('requests.onRequest')}
                {item.estimate !== null && ` ${t('requests.perUnit')}`}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};
