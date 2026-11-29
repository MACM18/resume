import type { MouseEvent } from "react";

/** Keep chapter navigation on the current document, including pinned scenes. */
export function scrollToChapter(event: MouseEvent<HTMLAnchorElement>, id: string) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return false;

  const target = document.getElementById(id);
  if (!target) return false;

  event.preventDefault();
  const top = target.getBoundingClientRect().top + window.scrollY;
  window.history.pushState(null, "", `#${id}`);
  window.scrollTo({
    top,
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches || Math.abs(top - window.scrollY) > window.innerHeight * 1.5 ? "instant" : "smooth",
  });
  return true;
}
