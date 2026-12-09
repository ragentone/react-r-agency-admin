import { useCallback, useEffect, useState } from 'react';

import { DocumentTemplateApi, type IDocumentTemplateItem } from '../template.api';

/** Every registered document type, with loading / error state and a reload for "Erneut versuchen". */
export const useDocumentTemplates = () => {
  const [data, setData] = useState<IDocumentTemplateItem[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // State is only set once the request answers, never synchronously inside the effect.
  const fetchList = useCallback(
    () =>
      DocumentTemplateApi.list().then(result => {
        if (result.ok) setData(result.data ?? []);
        setError(result.ok ? null : result.error ?? 'error.unknown');
        setLoading(false);
      }),
    []
  );

  useEffect(() => {
    void fetchList();
  }, [fetchList]);

  const reload = () => {
    setLoading(true);
    void fetchList();
  };

  return { data, error, loading, reload };
};
