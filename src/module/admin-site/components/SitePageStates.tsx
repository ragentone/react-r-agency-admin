import { useAuthStore } from '@core/auth/auth.store.tsx';
import { CoreVariables } from '@core/core.variables.ts';
import { Link, useNavigate, useRouter } from '@tanstack/react-router';
import { cn } from '@ui/lib/utils';
import { Button, buttonVariants } from '@ui/shad-cn/components/button.tsx';
import { Skeleton } from '@ui/shad-cn/components/skeleton.tsx';
import { FileQuestion, Home, Lock, LogIn } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { SITE_PAGE_COLUMN } from '../blocks';
import type { useSitePage } from '../hooks';

type SitePageState = ReturnType<typeof useSitePage>['state'];

/** Router link in the look of the outline button. */
const LINK_BUTTON = cn(buttonVariants({ variant: 'outline' }), 'h-10 border-border/50');

/** Everything but the page itself: loading, login needed, forbidden, missing, load error. */
export const SitePageStates: React.FC<{
  state: Exclude<SitePageState, { status: 'ready' }>;
  retry: () => void;
}> = ({ state, retry }) => {
  const { t } = useTranslation('admin-site');
  const navigate = useNavigate();
  const router = useRouter();

  if (state.status === 'loading') {
    return (
      <div className={cn(SITE_PAGE_COLUMN, 'space-y-4 py-6')} aria-busy="true">
        <Skeleton className="h-8 w-3/4 rounded-full" />
        <Skeleton className="h-4 w-1/2 rounded-full" />
        <div className="space-y-2.5 pt-4">
          {[0, 1, 2, 3, 4].map(i => (
            <Skeleton key={i} className="h-4 w-full rounded-full" />
          ))}
          <Skeleton className="h-4 w-2/3 rounded-full" />
        </div>
      </div>
    );
  }

  if (state.status === 'login' || state.status === 'forbidden') {
    const login = state.status === 'login';
    return (
      <div className="mx-auto flex max-w-sm flex-col items-center px-8 py-20 text-center">
        <span className="grid size-14 place-items-center rounded-full bg-foreground/[0.07]">
          <Lock className="size-6" aria-hidden="true" />
        </span>
        <h1 className="mt-4 text-title font-bold">
          {login ? t('sitePage.loginTitle') : t('sitePage.forbiddenTitle')}
        </h1>
        <p className="mt-1 text-body text-muted-foreground">
          {login ? t('sitePage.login') : t('sitePage.forbidden')}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {login && (
            <Button
              onClick={() => {
                // Back to this page after the login.
                useAuthStore.getState().setAfterLoginRoute(router.state.location);
                void navigate({ to: CoreVariables.routePathAuth });
              }}
              className="h-10"
            >
              <LogIn className="size-4" aria-hidden="true" />
              {t('sitePage.loginAction')}
            </Button>
          )}
          <Link to="/" className={LINK_BUTTON}>
            <Home className="size-4" aria-hidden="true" />
            {t('sitePage.home')}
          </Link>
        </div>
      </div>
    );
  }

  const missing = state.status === 'missing';
  return (
    <div className="mx-auto flex max-w-sm flex-col items-center px-8 py-20 text-center">
      <span className="grid size-14 place-items-center rounded-full bg-foreground/[0.07]">
        <FileQuestion className="size-6" aria-hidden="true" />
      </span>
      <h1 className="mt-4 text-title font-bold">
        {missing ? t('sitePage.missingTitle') : t('error.load')}
      </h1>
      {missing && <p className="mt-1 text-body text-muted-foreground">{t('sitePage.missing')}</p>}
      <div className="mt-6 flex gap-2">
        {!missing && (
          <Button onClick={retry} className="h-10">
            {t('retry')}
          </Button>
        )}
        <Link to="/" className={LINK_BUTTON}>
          <Home className="size-4" aria-hidden="true" />
          {t('sitePage.home')}
        </Link>
      </div>
    </div>
  );
};
