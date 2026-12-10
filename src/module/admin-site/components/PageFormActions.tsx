import { Link } from '@tanstack/react-router';
import { AdminButton } from '@ui/admin-kit';
import { buttonVariants } from '@ui/shad-cn/components/button.tsx';
import { Eye, Trash2 } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { sitePagePath } from '../const';
import type { ISitePage } from '../types';

interface IPageFormActionsProps {
  page: ISitePage;
  saving: boolean;
  showViewLink: boolean;
  /** Called before navigating – asks about unsaved changes first. */
  onView: (to: string) => void;
  onDelete: () => void;
}

/** Header icons of the editor: view / preview the page and delete it. */
export const PageFormActions: React.FC<IPageFormActionsProps> = ({
  page,
  saving,
  showViewLink,
  onView,
  onDelete,
}) => {
  const { t } = useTranslation('admin-site');
  const viewLabel = page.published ? t('pages.view') : t('pages.preview');
  const to = sitePagePath(page.slug);
  return (
    <>
      {showViewLink && (
        <Link
          to={to}
          aria-label={viewLabel}
          title={viewLabel}
          className={buttonVariants({ variant: 'ghost', size: 'icon-md' })}
          onClick={event => {
            event.preventDefault();
            onView(to);
          }}
        >
          <Eye aria-hidden="true" />
        </Link>
      )}
      <AdminButton
        type="button"
        variant="ghost"
        size="icon-md"
        onClick={onDelete}
        disabled={saving}
        aria-label={t('pages.delete.action')}
        title={t('pages.delete.action')}
        className="text-destructive hover:text-destructive"
      >
        <Trash2 aria-hidden="true" />
      </AdminButton>
    </>
  );
};
