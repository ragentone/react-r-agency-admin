import { useEffect, useState } from 'react';

import {
  type DocumentSettings,
  DocumentTemplateApi,
  type IDocumentTemplateDetail,
  type IJsxProblem,
} from '../template.api';

type LoadResult = Awaited<ReturnType<typeof DocumentTemplateApi.get>>;

/** Current values of the switches of a loaded template. */
const valuesOf = (detail: IDocumentTemplateDetail): DocumentSettings =>
  Object.fromEntries((detail.settings ?? []).map(setting => [setting.key, setting.value]));

const same = (a: DocumentSettings, b: DocumentSettings) =>
  Object.keys(a).every(key => a[key] === b[key]) && Object.keys(b).every(key => a[key] === b[key]);

/** State of one template's editor: loads it, checks the JSX live while typing, saves or resets it. */
export const useDocumentTemplateEditor = (templateKey: string) => {
  const [detail, setDetail] = useState<IDocumentTemplateDetail | null>(null);
  const [jsx, setJsx] = useState('');
  const [original, setOriginal] = useState('');
  const [settings, setSettings] = useState<DocumentSettings>({});
  const [savedSettings, setSavedSettings] = useState<DocumentSettings>({});
  const [errors, setErrors] = useState<IJsxProblem[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  /** Shows a loaded template (current version), or the error. */
  const apply = (result: LoadResult) => {
    if (!result.ok || !result.data) return setError(result.error ?? 'Vorlage konnte nicht geladen werden.');
    setError(null);
    setErrors([]);
    setDetail(result.data);
    setJsx(result.data.jsx ?? '');
    setOriginal(result.data.jsx ?? '');
    setSettings(valuesOf(result.data));
    setSavedSettings(valuesOf(result.data));
  };

  useEffect(() => {
    let cancelled = false;
    void DocumentTemplateApi.get(templateKey).then(result => {
      if (!cancelled) apply(result);
    });
    return () => {
      cancelled = true;
    };
    // `apply` only uses the setters; the key is the trigger.
     
  }, [templateKey]);

  /** Live check while typing: half a second after the last change. Nothing is saved. */
  useEffect(() => {
    if (!jsx.trim()) return;
    let cancelled = false;
    const timer = window.setTimeout(() => {
      void DocumentTemplateApi.check(templateKey, jsx).then(result => {
        if (!cancelled) setErrors(result.errors ?? []);
      });
    }, 500);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [templateKey, jsx]);

  /** Saves the JSX, then the switches when they changed. */
  const saveAll = async () => {
    const result = await DocumentTemplateApi.save(templateKey, jsx);
    if (!result.ok || result.errors.length || same(settings, savedSettings)) return result;
    const stored = await DocumentTemplateApi.saveSettings(templateKey, settings);
    return { ok: stored.ok, errors: [], error: stored.error };
  };

  /** Runs save or reset; JSX problems stay in the editor, success shows `message` and reloads the template. */
  const run = async (action: () => Promise<{ ok: boolean; errors?: IJsxProblem[]; error?: string }>, message: string) => {
    setNotice(null);
    setBusy(true);
    const result = await action();
    setBusy(false);
    if (result.errors?.length) {
      setErrors(result.errors);
      return setError('Die Vorlage hat Fehler und wurde nicht gespeichert.');
    }
    if (!result.ok) return setError(result.error ?? 'Aktion fehlgeschlagen.');
    setError(null);
    setErrors([]);
    setNotice(message);
    apply(await DocumentTemplateApi.get(templateKey));
  };

  return {
    detail,
    jsx,
    errors,
    busy,
    error,
    notice,
    settings,
    dirty: jsx !== original || !same(settings, savedSettings),
    changeSetting: (key: string, value: boolean) => {
      setNotice(null);
      setSettings(current => ({ ...current, [key]: value }));
    },
    changeJsx: (value: string) => {
      setNotice(null);
      setJsx(value);
    },
    save: () => run(saveAll, 'Gespeichert. Neue Dokumente nutzen diese Vorlage und Einstellungen.'),
    reset: () => run(() => DocumentTemplateApi.reset(templateKey), 'Auf die Standardvorlage zurückgesetzt.'),
  };
};
