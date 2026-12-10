import type {
  EditedImageResult,
  ImageEditorState,
  ImageExportOptions,
} from '@core/media/image-editor';
import { useMedia } from '@core/media/provider/use.media.ts';
import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { useAdminPageImageUpload } from '../../hooks/use.admin.page.image';
import { usePageImageTracker } from '../utils/image.session';
import type { IImageEditResult } from './image.field.types';

/** Result of the image editor: WebP, same limits as the upload shrink. */
const EDITOR_EXPORT: ImageExportOptions = {
  mimeType: 'image/webp',
  quality: 0.9,
  maxWidth: 2400,
  maxHeight: 2400,
  maxSizeBytes: 6 * 1024 * 1024,
  fileName: 'image.webp',
};

interface IUseImageFieldProps {
  value: string;
  original: string;
  editState: Record<string, unknown> | null;
  onChange: (value: string) => void;
  onEdited?: (next: IImageEditResult) => void;
}

/** Upload, edit (non-destructive) and restore of one block image. */
export const useImageField = ({
  value,
  original,
  editState,
  onChange,
  onEdited,
}: IUseImageFieldProps) => {
  const { t } = useTranslation('admin-site');
  const upload = useAdminPageImageUpload();
  const tracker = usePageImageTracker();
  const [busy, setBusy] = useState(false);
  const { showImageEditor } = useMedia();
  /** Files uploaded here, by url – edited locally instead of downloaded again. */
  const files = useRef(new Map<string, File>());

  /** Uploads one file – returns its url (null + toast on error). */
  const send = async (file: File): Promise<string | null> => {
    setBusy(true);
    const result = await upload(file);
    setBusy(false);
    if (result.ok && result.url) {
      tracker?.track(result.url);
      files.current.set(result.url, file);
      return result.url;
    }
    toast.error(t(result.error ?? 'error.imageUpload'));
    return null;
  };

  const pick = async (file: File | undefined) => {
    if (!file) return;
    const url = await send(file);
    if (url) onChange(url);
  };

  /**
   * Non-destructive: the editor always opens the **original** (with the saved state of the last
   * edit), the result is uploaded as the shown image. Older results are cleaned up like any
   * replaced image (session discard / server on save); the original stays as long as it's used.
   */
  const edit = async () => {
    const sourceUrl = original || value;
    let source: File | Blob | undefined = files.current.get(sourceUrl);
    if (!source) {
      setBusy(true);
      try {
        const response = await fetch(sourceUrl, { mode: 'cors' });
        if (!response.ok) throw new Error(String(response.status));
        source = await response.blob();
      } catch {
        toast.error(t('blocks.field.editLoadError'));
        return;
      } finally {
        setBusy(false);
      }
    }
    showImageEditor({
      image: source,
      exportOptions: EDITOR_EXPORT,
      initialState: original && editState ? (editState as Partial<ImageEditorState>) : undefined,
      onSave: (result: EditedImageResult) => {
        const type = result.blob.type || 'image/webp';
        const file =
          result.file ?? new File([result.blob], `image.${type.split('/')[1] ?? 'webp'}`, { type });
        void send(file).then(url => {
          if (url) onEdited?.({ url, original: sourceUrl, state: result.state });
        });
      },
    });
  };

  /** Back to the untouched upload (the edited result is cleaned up like a replaced image). */
  const restore = () => {
    if (original) onEdited?.({ url: original, original: '', state: null });
  };

  return { busy, pick, edit, restore };
};
