import React from 'react';

/** Field heading with icon (the control carries its own accessible name). */
export const FieldLabel: React.FC<{ icon: React.ElementType; text: string }> = ({
  icon: Icon,
  text,
}) => (
  <span aria-hidden className="-mb-2 flex items-center gap-2 text-sm font-medium">
    <Icon className="size-4 text-muted-foreground" />
    {text}
  </span>
);
