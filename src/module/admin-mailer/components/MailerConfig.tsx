import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@ui/shad-cn/components/empty.tsx';
import { Settings } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

/** Konfiguration des Mailers (Absender, Versand). Inhalte folgen. */
export const MailerConfig: React.FC = () => {
  const { t } = useTranslation('admin-mailer');
  return (
    <Empty className="border-border/50">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Settings />
        </EmptyMedia>
        <EmptyTitle>{t('config.empty.title')}</EmptyTitle>
        <EmptyDescription>{t('config.empty.text')}</EmptyDescription>
      </EmptyHeader>
    </Empty>
  );
};
