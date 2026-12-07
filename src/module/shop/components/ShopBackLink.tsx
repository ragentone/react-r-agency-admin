import { Link } from '@tanstack/react-router';
import { Button } from '@ui/shad-cn/components/button.tsx';
import { ChevronLeft } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

/** Zurück-Button mit Icon, links neben dem Seitentitel. */
export const ShopBackLink: React.FC<{ to: string; label?: string }> = ({ to, label }) => {
  const { t } = useTranslation('shop');
  const text = label ?? t('back');
  return (
    <Button
      asChild
      variant="ghost"
      size="icon-lg"
      aria-label={text}
      title={text}
      className="shrink-0"
    >
      <Link to={to}>
        <ChevronLeft className="size-5" />
      </Link>
    </Button>
  );
};
