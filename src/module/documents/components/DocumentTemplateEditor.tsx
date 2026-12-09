import { Alert, AlertDescription } from '@ui/shad-cn/components/alert.tsx';
import { Button } from '@ui/shad-cn/components/button.tsx';
import { Skeleton } from '@ui/shad-cn/components/skeleton.tsx';
import { Tooltip, TooltipContent, TooltipTrigger } from '@ui/shad-cn/components/tooltip.tsx';
import { Eye, RotateCcw, Save, ShieldCheck } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { toast } from 'sonner';

import { pdfUrl } from '../document.pdf';
import { DocumentTemplateApi, type IJsxProblem } from '../template.api';
import { DocumentPreviewDrawer } from './DocumentPreviewDrawer';
import { DocumentTemplateCode } from './DocumentTemplateCode';

/** Icon-only footer action with a tooltip; the label is the accessible name. */
const FooterAction: React.FC<{
  label: string;
  icon: React.ReactNode;
  primary?: boolean;
  disabled?: boolean;
  onClick: () => void;
}> = ({ label, icon, primary, disabled, onClick }) => (
  <Tooltip>
    <TooltipTrigger asChild>
      <Button
        size="icon-lg"
        variant={primary ? 'default' : 'ghost'}
        aria-label={label}
        disabled={disabled}
        onClick={onClick}
      >
        {icon}
      </Button>
    </TooltipTrigger>
    <TooltipContent>{label}</TooltipContent>
  </Tooltip>
);

/** Result of an action as a toast, like the notifications of the app. */
const say = (text: string, ok: boolean) => (ok ? toast.success(text) : toast.error(text));

/** Editor of one document template: code in the middle, check / preview / save / reset in a fixed footer. */
export const DocumentTemplateEditor: React.FC<{ templateKey: string }> = ({ templateKey }) => {
  const [jsx, setJsx] = useState('');
  const [original, setOriginal] = useState('');
  const [placeholders, setPlaceholders] = useState<string[]>([]);
  const [problems, setProblems] = useState<IJsxProblem[]>([]);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [busy, setBusy] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [previewOpen, setPreviewOpen] = useState(false);

  // Release the previous preview's object URL when a new one replaces it or the editor closes.
  useEffect(() => () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
  }, [previewUrl]);

  useEffect(() => {
    DocumentTemplateApi.get(templateKey).then(result => {
      if (!result.ok || !result.data) return setLoadError(result.error ?? 'error.unknown');
      setJsx(result.data.jsx);
      setOriginal(result.data.jsx);
      setPlaceholders(result.data.placeholders);
      setLoaded(true);
    });
  }, [templateKey]);

  const run = async (action: () => Promise<void>) => {
    setBusy(true);
    await action();
    setBusy(false);
  };

  const check = () =>
    run(async () => {
      const result = await DocumentTemplateApi.check(templateKey, jsx);
      setProblems(result.errors);
      if (!result.ok) say(result.error ?? 'error.unknown', false);
      else if (result.errors.length === 0) say('Vorlage ist gültig.', true);
      else say('Die Vorlage hat Fehler.', false);
    });

  const save = () =>
    run(async () => {
      const result = await DocumentTemplateApi.save(templateKey, jsx);
      setProblems(result.errors);
      if (!result.ok) return say(result.error ?? 'error.unknown', false);
      if (result.errors.length === 0) {
        setOriginal(jsx);
        say('Gespeichert. Neue Dokumente nutzen diese Vorlage.', true);
      } else say('Nicht gespeichert: Die Vorlage hat Fehler.', false);
    });

  const reset = () =>
    run(async () => {
      const result = await DocumentTemplateApi.reset(templateKey);
      if (!result.ok) return say(result.error ?? 'error.unknown', false);
      const fresh = await DocumentTemplateApi.get(templateKey);
      if (fresh.ok && fresh.data) {
        setJsx(fresh.data.jsx);
        setOriginal(fresh.data.jsx);
      }
      setProblems([]);
      say('Auf die Standardvorlage zurückgesetzt.', true);
    });

  const preview = () =>
    run(async () => {
      const result = await DocumentTemplateApi.preview(templateKey, jsx);
      if (result.ok && result.data) {
        setPreviewUrl(pdfUrl(result.data));
        setPreviewOpen(true);
      } else
        say(
          result.error === 'no_document'
            ? 'Noch kein festgeschriebenes Dokument für die Vorschau.'
            : result.error ?? 'error.unknown',
          false
        );
    });

  if (!loaded)
    return loadError ? <p className="text-destructive">{loadError}</p> : <Skeleton className="h-40 w-full" />;

  const dirty = jsx !== original;

  return (
    <div className="flex flex-col">
      <DocumentTemplateCode value={jsx} placeholders={placeholders} onChange={setJsx} />
      {problems.length > 0 && (
        <Alert variant="destructive" className="mt-4 border-border/50">
          <AlertDescription>
            {problems.map((problem, index) => (
              <span key={index} className="block">
                Zeile {problem.line}, Spalte {problem.column}: {problem.message}
              </span>
            ))}
          </AlertDescription>
        </Alert>
      )}
      <DocumentPreviewDrawer open={previewOpen} onOpenChange={setPreviewOpen} src={previewUrl} />
      <div className="sticky bottom-0 z-10 flex w-full gap-2 border-t border-border/50 bg-background px-3 py-3">
        <FooterAction label="Prüfen" icon={<ShieldCheck className="size-6" />} disabled={busy} onClick={check} />
        <FooterAction label="Vorschau" icon={<Eye className="size-6" />} disabled={busy} onClick={preview} />
        <FooterAction label="Speichern" icon={<Save className="size-6" />} primary disabled={busy || !dirty} onClick={save} />
        <FooterAction label="Zurücksetzen" icon={<RotateCcw className="size-6" />} disabled={busy} onClick={reset} />
      </div>
    </div>
  );
};
