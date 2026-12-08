import React from 'react';
import { useTranslation } from 'react-i18next';

import type { IMailTemplateDetail } from '../types';
import { MailerTemplatePlaceholders } from './MailerTemplatePlaceholders';

/** General tab: facts about the mail and its placeholders. */
export const MailerTemplateInfo: React.FC<{ detail: IMailTemplateDetail }> = ({ detail }) => {
  const { t } = useTranslation('admin-mailer');
  return (
    <>
      <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-3">
        <dt className="text-muted-foreground">{t('info.key')}</dt>
        <dd className="font-bold">{detail.key}</dd>
        <dt className="text-muted-foreground">{t('info.group')}</dt>
        <dd>{detail.group}</dd>
        <dt className="text-muted-foreground">{t('info.from')}</dt>
        <dd>{t(`templates.from.${detail.from}`)}</dd>
        <dt className="text-muted-foreground">{t('info.path')}</dt>
        <dd className="break-all font-mono text-sm">{detail.path}</dd>
        <dt className="text-muted-foreground">{t('templates.columns.state')}</dt>
        <dd>{detail.customized ? t('templates.state.custom') : t('templates.state.default')}</dd>
      </dl>
      <p className="mt-6 text-muted-foreground">{t('info.hint')}</p>
      <MailerTemplatePlaceholders items={detail.placeholders} />
    </>
  );
};
