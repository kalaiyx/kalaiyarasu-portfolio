// Browser-only handle to the Locomotive Scroll instance, set from an effect.
type Scroller = {
  scrollTo: (target: HTMLElement, options?: { offset?: number; duration?: number }) => void;
};

let scroller: Scroller | null = null;

export function setScroller(next: Scroller | null) {
  scroller = next;
}

export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (scroller) {
    scroller.scrollTo(el, { offset: -72, duration: 1.4 });
  } else {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}
