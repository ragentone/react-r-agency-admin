import Compressor from 'compressorjs';

/** Big photos (phone camera) → max 2400 px, JPEG / WebP re-encoded. GIFs stay untouched. */
export const compressPageImage = (file: File): Promise<File> =>
  file.type === 'image/gif' || file.size < 600 * 1024
    ? Promise.resolve(file)
    : new Promise(resolve => {
        new Compressor(file, {
          maxWidth: 2400,
          maxHeight: 2400,
          quality: 0.85,
          convertSize: 2 * 1024 * 1024,
          success: result =>
            resolve(
              result.size < file.size ? new File([result], file.name, { type: result.type }) : file
            ),
          error: () => resolve(file),
        });
      });
