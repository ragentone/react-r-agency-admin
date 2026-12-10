import type { ImageEditorState } from '@core/media/image-editor';

export interface IImageFieldProps {
  label: string;
  hint?: string;
  disabled?: boolean;
  value: string;
  onChange: (value: string) => void;
  /** Tailwind aspect class of the preview. */
  aspect?: string;
  /** Focus point (0–100) – tap / click on the preview or arrow keys move it. */
  focus?: { x: number; y: number };
  onFocusChange?: (focus: { x: number; y: number }) => void;
  /** Non-destructive editing: untouched upload behind `value` ('' = not edited). */
  original?: string;
  /** Editor state of the last edit – reopens the original with crop, filters, text … */
  editState?: Record<string, unknown> | null;
  /** Offers the image editor; called with the new result (or the restored original). */
  onEdited?: (next: IImageEditResult) => void;
}

export interface IImageEditResult {
  /** Image to show (edited result or, after restoring, the original). */
  url: string;
  /** Untouched upload – '' after restoring. */
  original: string;
  state: ImageEditorState | null;
}
