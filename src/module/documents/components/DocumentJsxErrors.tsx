import React from 'react';

import type { IJsxProblem } from '../template.api';

/** Problems of a JSX template from the server, each with its position. */
export const DocumentJsxErrors: React.FC<{ errors: IJsxProblem[] }> = ({ errors }) => {
  if (!errors.length) return null;
  return (
    <ul className="flex max-h-32 shrink-0 flex-col gap-1 overflow-y-auto rounded-xl border border-destructive/50 p-3 text-destructive">
      {errors.map((item, index) => (
        <li key={`${item.line}-${item.column}-${index}`}>
          <span className="font-mono text-sm">{`Zeile ${item.line}, Spalte ${item.column}:`}</span> {item.message}
        </li>
      ))}
    </ul>
  );
};
