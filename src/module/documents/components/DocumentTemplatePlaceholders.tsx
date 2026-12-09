import { Badge } from '@ui/shad-cn/components/badge.tsx';
import React from 'react';

/** Values the document reads from its context; required ones are marked. */
export const DocumentTemplatePlaceholders: React.FC<{ items: string[]; required: string[] }> = ({
  items,
  required,
}) => (
  <div className="mt-6 flex flex-col gap-3">
    <span className="font-bold">Platzhalter</span>
    <ul className="flex flex-col divide-y divide-border/50 rounded-xl border border-border/50">
      {items.map(name => (
        <li key={name} className="flex flex-wrap items-center gap-2 p-3">
          <code className="font-mono text-sm font-bold">{name}</code>
          <Badge variant="outline" className="border-border/50">
            {required.includes(name) ? 'Pflicht' : 'Optional'}
          </Badge>
        </li>
      ))}
    </ul>
  </div>
);
