import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@ui/shad-cn/components/empty.tsx';
import { Mail } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

/** Platzhalter des zentralen Mailers. Inhalte (Vorlagen je Bereich) folgen. */
export const MailerArea: React.FC = () => {
  const { t } = useTranslation('admin-mailer');
  return (
    <Empty className="border-border/50">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Mail />
        </EmptyMedia>
        <EmptyTitle>{t('empty.title')}</EmptyTitle>
        <EmptyDescription>{t('empty.text')}</EmptyDescription>
      </EmptyHeader>
    </Empty>
  );
};
