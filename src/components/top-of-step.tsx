const showTop = (element: HTMLElement | null) => {
  if (element !== null) {
    globalThis.scrollTo(0, 0);

    element.parentElement?.scrollTo(0, 0);
  }
};

/** Shows a step of the game from its top: the page would keep the scroll of the one before. Goes first in what scrolls, with the step as its `key`. */
export function TopOfStep() {
  return <span ref={showTop} hidden />;
}
