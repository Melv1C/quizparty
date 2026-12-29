/** Scrolls as little as possible to show an element that has just appeared, as its `ref`. */
export const showNearest = (element: HTMLElement | null) => {
  element?.scrollIntoView({ block: 'nearest' });
};
