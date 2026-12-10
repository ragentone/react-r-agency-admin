import { Crosshair } from 'lucide-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

const clamp = (value: number) => Math.min(100, Math.max(0, Math.round(value)));

interface IFocusPickerProps {
  focus: { x: number; y: number };
  onFocusChange: (focus: { x: number; y: number }) => void;
  disabled?: boolean;
  /** Id of the element that describes the slider (hint text). */
  describedBy: string;
}

/** Overlay on the image: tap / click or arrow keys set the focus point (0–100 %). */
export const FocusPicker: React.FC<IFocusPickerProps> = ({
  focus,
  onFocusChange,
  disabled,
  describedBy: hintId,
}) => {
  const { t } = useTranslation('admin-site');

  const setFocusFromPointer = (event: React.PointerEvent<HTMLDivElement>) => {
    if (disabled) return;
    const box = event.currentTarget.getBoundingClientRect();
    onFocusChange({
      x: clamp(((event.clientX - box.left) / box.width) * 100),
      y: clamp(((event.clientY - box.top) / box.height) * 100),
    });
  };

  const moveFocus = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (disabled) return;
    const step = event.shiftKey ? 10 : 2;
    const delta: Record<string, [number, number]> = {
      ArrowLeft: [-step, 0],
      ArrowRight: [step, 0],
      ArrowUp: [0, -step],
      ArrowDown: [0, step],
    };
    const move = delta[event.key];
    if (!move) return;
    event.preventDefault();
    onFocusChange({ x: clamp(focus.x + move[0]), y: clamp(focus.y + move[1]) });
  };

  return (
    <div
      role="slider"
      tabIndex={disabled ? -1 : 0}
      aria-label={t('blocks.hero.focus')}
      aria-describedby={hintId}
      aria-valuetext={`${focus.x}% / ${focus.y}%`}
      aria-valuenow={focus.x}
      aria-valuemin={0}
      aria-valuemax={100}
      onPointerDown={setFocusFromPointer}
      onKeyDown={moveFocus}
      className="absolute inset-0 cursor-crosshair touch-none outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-inset"
    >
      <span
        aria-hidden="true"
        style={{ left: `${focus.x}%`, top: `${focus.y}%` }}
        className="pointer-events-none absolute grid size-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-white bg-black/40 shadow-lg"
      >
        <Crosshair className="size-4 text-white" />
      </span>
    </div>
  );
};
