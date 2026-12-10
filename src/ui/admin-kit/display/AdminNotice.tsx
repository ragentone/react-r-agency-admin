import { cn } from '@ui/lib/utils';
import { Alert, AlertDescription, AlertTitle } from '@ui/shad-cn/components/alert.tsx';
import { AlertTriangle, CheckCircle2, Info, type LucideIcon,XCircle } from 'lucide-react';
import React from 'react';

export type AdminNoticeTone = 'info' | 'success' | 'warning' | 'error';

const ICONS: Record<AdminNoticeTone, LucideIcon> = {
  info: Info,
  success: CheckCircle2,
  warning: AlertTriangle,
  error: XCircle,
};

interface IAdminNoticeProps {
  tone?: AdminNoticeTone;
  title?: string;
  /** Already translated text. */
  description?: React.ReactNode;
  /** Optional button under the text, e.g. "Erneut versuchen". */
  action?: React.ReactNode;
  className?: string;
}

/** Inline message for a whole block: info, success, warning or error. Errors use the destructive style. */
export const AdminNotice: React.FC<IAdminNoticeProps> = ({
  tone = 'info',
  title,
  description,
  action,
  className,
}) => {
  const Icon = ICONS[tone];
  return (
    <Alert
      variant={tone === 'error' ? 'destructive' : 'default'}
      role={tone === 'error' ? 'alert' : 'status'}
      className={cn('border-border/50', className)}
    >
      <Icon className="size-4" aria-hidden />
      {title && <AlertTitle>{title}</AlertTitle>}
      {description && <AlertDescription>{description}</AlertDescription>}
      {action && <div className="col-span-full pt-1">{action}</div>}
    </Alert>
  );
};
