const MAX_EDGE = 1600;
/** Same limit as the runtime. */
const MAX_CHARS = 700_000;

/** Screenshot as a small JPEG data URL; `null` when the file is no readable image. */
export const toScreenshot = async (file: File): Promise<string | null> => {
  try {
    const bitmap = await createImageBitmap(file);
    let scale = Math.min(1, MAX_EDGE / Math.max(bitmap.width, bitmap.height));
    for (let attempt = 0; attempt < 4; attempt += 1, scale *= 0.7) {
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(bitmap.width * scale);
      canvas.height = Math.round(bitmap.height * scale);
      const context = canvas.getContext('2d');
      if (!context) return null;
      context.fillStyle = '#fff';
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      const data = canvas.toDataURL('image/jpeg', 0.8);
      if (data.length <= MAX_CHARS) return data;
    }
    return null;
  } catch {
    return null;
  }
};
