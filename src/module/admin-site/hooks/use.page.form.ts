import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { SITE_PAGE_SLUG_MAX } from '../const';
import { EMPTY_PAGE_VALUES, valuesFromPage } from '../page-form';
import { validatePageForm } from '../page-form.errors';
import type { ISitePage, ISitePageValues } from '../types';
import { cleanSlugInput, slugify } from '../utils';

interface IUsePageFormProps {
  open: boolean;
  mode: 'create' | 'edit';
  page: ISitePage | null;
  loadError?: string | null;
}

/** Values, validation and "unsaved changes" of the page editor drawer. */
export const usePageForm = ({ open, mode, page, loadError }: IUsePageFormProps) => {
  const { t } = useTranslation('admin-site');
  const [values, setValues] = useState<ISitePageValues>(EMPTY_PAGE_VALUES);
  /** Values when the drawer opened – unsaved changes = difference to these. */
  const [initial, setInitial] = useState<ISitePageValues>(EMPTY_PAGE_VALUES);
  const [touched, setTouched] = useState(false);
  /** New page: the slug follows the title until it is edited by hand. */
  const [slugManual, setSlugManual] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  // Fresh values whenever the drawer opens or the loaded page changes – adjusted during render.
  const [source, setSource] = useState<{ open: boolean; page: ISitePage | null; mode: string }>({
    open: false,
    page: null,
    mode,
  });
  if (open && (!source.open || source.page !== page || source.mode !== mode)) {
    setSource({ open, page, mode });
    const fresh = valuesFromPage(page);
    setValues(fresh);
    setInitial(fresh);
    setSlugManual(Boolean(page));
    setTouched(false);
    setServerError(null);
  } else if (!open && source.open) {
    setSource({ open: false, page: null, mode });
  }

  const loadingPage = mode === 'edit' && !page;
  const ready = !loadingPage;
  const errors = validatePageForm(values, t);

  const patch = (next: Partial<ISitePageValues>) => {
    setValues(prev => ({ ...prev, ...next }));
    setTouched(true);
    setServerError(null);
  };
  const set = <K extends keyof ISitePageValues>(key: K, value: ISitePageValues[K]) =>
    patch({ [key]: value } as Partial<ISitePageValues>);
  const setTitle = (next: string) => {
    setValues(prev => ({
      ...prev,
      title: next,
      slug: slugManual ? prev.slug : slugify(next, SITE_PAGE_SLUG_MAX),
    }));
    setTouched(true);
    setServerError(null);
  };
  const setSlug = (next: string) => {
    setSlugManual(true);
    set('slug', cleanSlugInput(next, SITE_PAGE_SLUG_MAX));
  };

  const dirty = useMemo(
    () => ready && !loadError && JSON.stringify(values) !== JSON.stringify(initial),
    [values, initial, ready, loadError]
  );

  // Reload / tab close with unsaved changes → the browser asks first.
  useEffect(() => {
    if (!open || !dirty) return;
    const onBeforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      // Older browsers need a return value to show the prompt.
      event.returnValue = '';
    };
    window.addEventListener('beforeunload', onBeforeUnload);
    return () => window.removeEventListener('beforeunload', onBeforeUnload);
  }, [open, dirty]);

  return {
    values,
    errors,
    touched,
    setTouched,
    serverError,
    setServerError,
    loadingPage,
    ready,
    dirty,
    patch,
    set,
    setTitle,
    setSlug,
  };
};

export type PageFormState = ReturnType<typeof usePageForm>;
