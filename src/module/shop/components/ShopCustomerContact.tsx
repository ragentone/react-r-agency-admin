import { Button } from '@ui/shad-cn/components/button.tsx';
import { Check, Copy } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

/** E-mail or phone as a link (mailto / tel) with a copy button next to it. */
export const ShopCustomerContact = ({
  value,
  kind,
}: {
  value: string;
  kind: 'email' | 'phone';
}) => {
  const { t } = useTranslation('shop');
  const [copied, setCopied] = useState(false);
  if (!value) return <span className="text-muted-foreground">–</span>;

  const href = kind === 'email' ? `mailto:${value}` : `tel:${value.replace(/[^\d+]/g, '')}`;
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
      <a href={href} className="min-w-0 break-all underline-offset-4 hover:underline">
        {value}
      </a>
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        className="shrink-0"
        aria-label={t(copied ? 'customers.copied' : 'customers.copy')}
        onClick={() => void copy()}
      >
        {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
      </Button>
    </span>
  );
};
