/** Opens a base64 PDF in a new tab. The object URL is released after the tab has loaded. */
export const openPdf = (base64: string) => {
  const url = pdfUrl(base64);
  window.open(url, '_blank', 'noopener');
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
};

/** Object URL of a base64 PDF for inline display (e.g. an iframe). Caller revokes it. */
export const pdfUrl = (base64: string) => {
  const bytes = Uint8Array.from(atob(base64), char => char.charCodeAt(0));
  return URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
};
