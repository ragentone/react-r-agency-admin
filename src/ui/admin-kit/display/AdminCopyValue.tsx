import { Button } from '@ui/shad-cn/components/button.tsx';
import { Check, Copy } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

const hrefOf = (kind: 'email' | 'phone' | 'text', value: string) => {
  if (kind === 'email') return `mailto:${value}`;
  if (kind === 'phone') return `tel:${value.replace(/[^\d+]/g, '')}`;
  return undefined;
};

/** A value with a copy button; e-mail and phone are links (`mailto:` / `tel:`). Empty = dash. */
export const AdminCopyValue: React.FC<{
  value?: string | null;
  kind?: 'email' | 'phone' | 'text';
}> = ({ value, kind = 'text' }) => {
  const { t } = useTranslation('base');
  const [copied, setCopied] = useState(false);
  if (!value) return <span className="text-muted-foreground">–</span>;

  const href = hrefOf(kind, value);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard blocked: the link still works.
    }
  };

  return (
    <span className="flex min-w-0 items-center gap-1">
      {href ? (
        <a href={href} className="min-w-0 break-all underline-offset-4 hover:underline">
          {value}
        </a>
      ) : (
        <span className="min-w-0 break-all">{value}</span>
      )}
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        className="shrink-0"
        aria-label={t(copied ? 'adminKit.copied' : 'adminKit.copy')}
        onClick={() => void copy()}
      >
        {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
      </Button>
    </span>
  );
};
