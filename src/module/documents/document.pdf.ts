/** Object URL of a base64 PDF for inline display (e.g. an iframe). Caller revokes it. */
export const pdfUrl = (base64: string) => {
  const bytes = Uint8Array.from(atob(base64), char => char.charCodeAt(0));
  return URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
};
