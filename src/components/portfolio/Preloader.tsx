import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { site } from "@/lib/site";

export function Preloader({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const percent = useRef<HTMLSpanElement>(null);
  const done = useRef(onDone);
  done.current = onDone;
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fill = reduce ? 0.4 : 1.4;
    const counter = { value: 0 };
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ onComplete: () => setGone(true) });
      tl.from(".pre-letter", {
        opacity: 0,
        y: 28,
        filter: "blur(10px)",
        stagger: 0.05,
        duration: 0.6,
        ease: "power3.out",
      })
        .to(".progress-bar", { width: "100%", duration: fill, ease: "power2.out" }, 0)
        .to(
          counter,
          {
            value: 100,
            duration: fill,
            ease: "power2.out",
            onUpdate: () => {
              if (percent.current) percent.current.textContent = `${Math.round(counter.value)}%`;
            },
          },
          0,
        )
        .to(".progress-wrap", { opacity: 0, y: 10, duration: 0.3, ease: "power2.in" })
        .add(() => done.current())
        .to(root.current, { opacity: 0, scale: 0.9, duration: reduce ? 0.2 : 0.7, ease: "power2.inOut" });
    }, root);
    return () => ctx.revert();
  }, []);

  if (gone) return null;

  return (
    <div
      ref={root}
      className="preloader preloader-failsafe fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
      role="status"
      aria-label="Loading portfolio"
    >
      <div className="starfield pointer-events-none absolute inset-0 opacity-70" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 size-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-glow-blue/25 blur-[120px]" />
      <p
        aria-hidden="true"
        className="relative text-4xl font-semibold tracking-[-0.04em] sm:text-6xl"
      >
        {site.name.split("").map((letter, i) => (
          <span key={i} className="pre-letter text-gradient inline-block">
            {letter}
          </span>
        ))}
      </p>
      <div className="progress-wrap relative mt-10 w-[min(20rem,70vw)]">
        <div className="h-px w-full overflow-hidden rounded-full bg-foreground/15">
          <div className="progress-bar h-full w-0 bg-glow shadow-[0_0_18px_2px_var(--glow)]" />
        </div>
        <div className="mt-3 flex items-center justify-between text-xs uppercase tracking-[0.3em] text-foreground/50">
          <span>Loading</span>
          <span ref={percent} className="tabular-nums">
            0%
          </span>
        </div>
      </div>
    </div>
  );
}
