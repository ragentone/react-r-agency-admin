/** Shared by the blocks with an editable, croppable image (image, split). */
export interface IEditableImageData {
  /** Shown image – the edited result if edited. */
  imageUrl: string;
  /** Non-destructive editing: the untouched upload ('' = not edited). */
  imageOriginal: string;
  /** Image editor state to edit the original again – null = not edited. */
  imageEdit: Record<string, unknown> | null;
  /** Focus point of the image in percent (0–100) – centre of every crop. */
  focusX: number;
  focusY: number;
}

/** `auto` = whole image, otherwise cropped around the focus point. */
export type ImageRatio = 'auto' | '16/9' | '4/3' | '1/1' | '3/4';

export const IMAGE_RATIOS: ImageRatio[] = ['auto', '16/9', '4/3', '1/1', '3/4'];

export interface IImageBlockData extends IEditableImageData {
  /** Describes the image for screen readers ('' = decorative). */
  alt: string;
  caption: string;
  ratio: ImageRatio;
  /** Edge to edge on phones. */
  wide: boolean;
}

export type SplitRatio = Exclude<ImageRatio, 'auto'>;

export const SPLIT_RATIOS: SplitRatio[] = ['4/3', '1/1', '3/4', '16/9'];

export interface ISplitBlockData extends IEditableImageData {
  alt: string;
  /** From tablet width – phones always show the image first. */
  imageSide: 'left' | 'right';
  ratio: SplitRatio;
  title: string;
  text: string;
  buttonLabel: string;
  buttonUrl: string;
}

/** Video formats – `9/16` for shorts / vertical clips. */
export type VideoRatio = '16/9' | '4/3' | '1/1' | '9/16';

export const VIDEO_RATIOS: VideoRatio[] = ['16/9', '4/3', '1/1', '9/16'];

export interface IVideoBlockData {
  url: string;
  caption: string;
  /** Own preview image ('' = dark area) – nothing is loaded from the provider before the tap. */
  posterUrl: string;
  ratio: VideoRatio;
}

export interface ICarouselItem {
  imageUrl: string;
  alt: string;
  caption: string;
}

/** Slide format – every image is cropped to it in the editor before the upload. */
export const CAROUSEL_RATIOS = ['16/9', '4/3', '1/1', '3/4'] as const;

export type CarouselRatio = (typeof CAROUSEL_RATIOS)[number];

/** Slides side by side from tablet width. */
export const CAROUSEL_PER_VIEW = ['1', '2', '3'] as const;

export type CarouselPerView = (typeof CAROUSEL_PER_VIEW)[number];

export type CarouselFit = 'cover' | 'contain';

export type CarouselCaption = 'below' | 'overlay';

export interface ICarouselBlockData {
  title: string;
  ratio: CarouselRatio;
  perView: CarouselPerView;
  /** `cover` crops to the format, `contain` shows the whole image. */
  fit: CarouselFit;
  caption: CarouselCaption;
  arrows: boolean;
  dots: boolean;
  loop: boolean;
  autoplay: boolean;
  /** Seconds per slide (autoplay). */
  interval: number;
  rounded: boolean;
  /** Edge to edge on phones. */
  wide: boolean;
  items: ICarouselItem[];
}
