/** Internal path, external link, mailto / tel, anchor. */
export const isSafeUrl = (url: string) => /^(https?:\/\/|mailto:|tel:|\/(?!\/)|#)/i.test(url);
export const isInternalUrl = (url: string) => /^\/(?!\/)/.test(url) || url.startsWith('#');

/** YouTube / Vimeo link → privacy friendly embed url (or null). */
export const videoEmbed = (url: string): { src: string; provider: 'youtube' | 'vimeo' } | null => {
  const value = url.trim();
  const youtube =
    /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/i.exec(
      value
    );
  if (youtube) {
    return {
      src: `https://www.youtube-nocookie.com/embed/${youtube[1]}?autoplay=1&rel=0`,
      provider: 'youtube',
    };
  }
  const vimeo = /vimeo\.com\/(?:video\/)?(\d{6,12})/i.exec(value);
  if (vimeo) {
    return {
      src: `https://player.vimeo.com/video/${vimeo[1]}?autoplay=1&dnt=1`,
      provider: 'vimeo',
    };
  }
  return null;
};
