import { Button, type ButtonProps } from '@ui/shad-cn/components/button.tsx';
import React from 'react';

export interface IAdminButtonProps extends Omit<ButtonProps, 'isLoading'> {
  /** Spinner, keeps the width, blocks clicks. */
  loading?: boolean;
  /** Icon before the text. For an icon-only button use `size="icon-lg"` and an `aria-label`. */
  icon?: React.ReactNode;
}

/**
 * Button of the admin: pill, 44 px high (`lg`) unless a size is given. One main action per
 * screen is `default` (black); the rest `outline`, `ghost` or `destructive`.
 */
export const AdminButton: React.FC<IAdminButtonProps> = ({
  size = 'lg',
  loading,
  icon,
  children,
  ...rest
}) => (
  <Button size={size} isLoading={loading} {...rest}>
    {icon}
    {children}
  </Button>
);
