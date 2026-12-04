const EDGE = 64;
const STEP = 12;

const scrollParent = (element: Element | null): Element | null => {
  if (!element) return document.scrollingElement;
  const { overflowY } = getComputedStyle(element);
  const scrolls = /(auto|scroll)/.test(overflowY) && element.scrollHeight > element.clientHeight;
  return scrolls ? element : scrollParent(element.parentElement);
};

/** Scroll the surrounding area while something is dragged close to its edge. */
export const scrollAtEdge = (from: Element, y: number) => {
  const area = scrollParent(from.parentElement);
  if (!area) return;
  const rect = area.getBoundingClientRect();
  const top = Math.max(rect.top, 0);
  const bottom = Math.min(rect.bottom, window.innerHeight);
  if (y < top + EDGE) area.scrollBy(0, -STEP);
  else if (y > bottom - EDGE) area.scrollBy(0, STEP);
};
