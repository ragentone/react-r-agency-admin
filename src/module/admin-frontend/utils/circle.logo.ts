/** Output size of the logo in px (square, PNG with transparent corners). */
export const BRAND_LOGO_SIZE = 512;

const load = (blob: Blob): Promise<HTMLImageElement> =>
  new Promise((resolve, reject) => {
    const url = URL.createObjectURL(blob);
    const image = new Image();
    image.onload = () => {
      URL.revokeObjectURL(url);
      resolve(image);
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('image_load_failed'));
    };
    image.src = url;
  });

/** Cut a cropped square into a circle: scaled down, transparent corners, PNG. */
export const toCircleLogo = async (blob: Blob, size = BRAND_LOGO_SIZE): Promise<File> => {
  const image = await load(blob);
  const side = Math.min(size, Math.max(image.width, image.height));
  const canvas = document.createElement('canvas');
  canvas.width = side;
  canvas.height = side;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('canvas_unavailable');
  ctx.imageSmoothingQuality = 'high';
  ctx.beginPath();
  ctx.arc(side / 2, side / 2, side / 2, 0, Math.PI * 2);
  ctx.closePath();
  ctx.clip();
  ctx.drawImage(image, 0, 0, side, side);
  const png = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, 'image/png'));
  if (!png) throw new Error('canvas_empty');
  return new File([png], 'brand-logo.png', { type: 'image/png' });
};
