import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { setScroller } from "@/lib/smooth-scroll";

type Setup = (ctx: { reduce: boolean }) => void;

/** Runs GSAP animations scoped to `scope`, and reverts them on unmount or when deps change. */
export function useGsap(scope: RefObject<HTMLElement | null>, setup: Setup, deps: unknown[] = []) {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => setup({ reduce }), scope);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/** Locomotive Scroll (smooth scrolling + data-scroll-speed parallax), kept in step with ScrollTrigger. */
export function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    let cancelled = false;
    let instance: { destroy: () => void } | null = null;
    void import("locomotive-scroll").then(({ default: LocomotiveScroll }) => {
      if (cancelled) return;
      const loco = new LocomotiveScroll({
        lenisOptions: { lerp: 0.09, smoothWheel: true },
        scrollCallback: () => ScrollTrigger.update(),
      });
      instance = loco;
      setScroller({ scrollTo: (target, options) => loco.scrollTo(target, options) });
      ScrollTrigger.refresh();
    });
    return () => {
      cancelled = true;
      setScroller(null);
      instance?.destroy();
    };
  }, []);
}

/** Hover handlers that make a button gently pulse in scale while the pointer is over it. */
export const pulseHover = {
  onMouseEnter: (e: React.MouseEvent<HTMLElement>) => {
    gsap.to(e.currentTarget, {
      scale: 1.06,
      duration: 0.5,
      ease: "power1.inOut",
      yoyo: true,
      repeat: -1,
      overwrite: true,
    });
  },
  onMouseLeave: (e: React.MouseEvent<HTMLElement>) => {
    gsap.to(e.currentTarget, { scale: 1, duration: 0.3, ease: "power2.out", overwrite: true });
  },
};
