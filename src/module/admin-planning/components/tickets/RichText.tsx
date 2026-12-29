import { cn } from '@ui/lib/utils';
import DOMPurify from 'dompurify';
import React, { useMemo } from 'react';

/** Stored ticket HTML, sanitized again before it is shown. */
export const RichText: React.FC<{ html: string; className?: string }> = ({ html, className }) => {
  const clean = useMemo(
    () => DOMPurify.sanitize(html, { USE_PROFILES: { html: true }, ADD_ATTR: ['target'] }),
    [html]
  );
  return (
    <div
      className={cn(
        'wrap-break-word [&_a]:underline [&_blockquote]:border-l-2 [&_blockquote]:border-border/50 [&_blockquote]:pl-3 [&_h1]:text-lg [&_h1]:font-bold [&_h2]:font-bold [&_h3]:font-semibold [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:min-h-5 [&_ul]:list-disc [&_ul]:pl-5',
        className
      )}
      // Sanitized above.
      dangerouslySetInnerHTML={{ __html: clean }}
    />
  );
};
