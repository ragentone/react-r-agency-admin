const HTML_TAG = /<\/?(p|br|strong|em|u|s|ul|ol|li|a|span|div|h[1-6]|blockquote)\b[^>]*>/i;

/** Plain text of an HTML string. Uses `textContent`, so no markup is rendered. */
export const htmlToPlainText = (html: string): string => {
  if (!html) return '';
  const doc = new DOMParser().parseFromString(html, 'text/html');
  return (doc.body.textContent ?? '').replace(/\s+/g, ' ').trim();
};

/**
 * Text for a plain-text field. Stored HTML from the old editor becomes text;
 * anything without typical markup is returned unchanged (so "a < b" stays as typed).
 */
export const plainTextFromStored = (value: string): string =>
  HTML_TAG.test(value) ? htmlToPlainText(value) : value;
