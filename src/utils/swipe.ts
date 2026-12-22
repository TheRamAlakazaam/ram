// Keep vertical scrolling and pinch zoom available while browsing photos.
export function onSwipe(
  element: HTMLElement,
  move: (direction: number) => void,
) {
  let start: Touch | undefined;
  element.addEventListener(
    "touchstart",
    (event) => {
      start = event.touches.length === 1 ? event.touches[0] : undefined;
    },
    { passive: true },
  );
  element.addEventListener("touchcancel", () => {
    start = undefined;
  });
  element.addEventListener(
    "touchend",
    (event) => {
      if (!start || !event.changedTouches.length) return;
      const end = event.changedTouches[0];
      const x = end.clientX - start.clientX;
      const y = end.clientY - start.clientY;
      start = undefined;
      if (Math.abs(x) > 44 && Math.abs(x) > Math.abs(y) * 1.2) {
        if (event.cancelable) event.preventDefault();
        move(x < 0 ? 1 : -1);
      }
    },
    { passive: false },
  );
}
