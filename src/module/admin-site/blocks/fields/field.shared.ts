export const LABEL =
  'mb-1.5 flex items-center justify-between gap-2 text-caption font-medium text-foreground';

export const CONTROL = 'rounded-xl text-base sm:text-body';

export interface IFieldProps {
  label: string;
  hint?: string;
  disabled?: boolean;
}
