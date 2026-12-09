import type React from 'react';

/** Props that make a row or card open on click, Enter and Space. */
export const rowOpenProps = (label: string, onOpen?: () => void) =>
  onOpen
    ? {
        tabIndex: 0,
        'aria-label': label,
        onClick: onOpen,
        onKeyDown: (event: React.KeyboardEvent) => {
          if (event.key !== 'Enter' && event.key !== ' ') return;
          event.preventDefault();
          onOpen();
        },
      }
    : {};
