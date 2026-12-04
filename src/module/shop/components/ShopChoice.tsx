import { ToggleGroup, ToggleGroupItem } from '@ui/shad-cn/components/toggle-group.tsx';
import React from 'react';

/** A few options side by side. */
export const ShopChoice = <T extends string | number>({
  label,
  value,
  options,
  text,
  onChange,
}: {
  label: string;
  value: T;
  options: readonly T[];
  text: (option: T) => React.ReactNode;
  onChange: (value: T) => void;
}) => (
  <div className="space-y-1.5">
    <p className="text-body font-bold">{label}</p>
    <ToggleGroup
      type="single"
      value={String(value)}
      aria-label={label}
      onValueChange={next => {
        const found = options.find(option => String(option) === next);
        if (found !== undefined) onChange(found);
      }}
      className="flex flex-wrap justify-start gap-2"
    >
      {options.map(option => (
        <ToggleGroupItem
          key={option}
          value={String(option)}
          className="h-11 min-w-11 rounded-full border border-border/50 px-4 font-bold data-[state=on]:bg-foreground data-[state=on]:text-background"
        >
          {text(option)}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  </div>
);
