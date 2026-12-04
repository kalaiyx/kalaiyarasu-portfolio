import { useRef } from "react";
import gsap from "gsap";
import { ArrowDown } from "@phosphor-icons/react";
import { pulseHover, useGsap } from "@/hooks/use-gsap";
import { scrollToSection } from "@/lib/smooth-scroll";

export function Hero({ ready }: { ready: boolean }) {
  const root = useRef<HTMLElement>(null);

  // Floating background glows run from the start.
  useGsap(root, ({ reduce }) => {
    if (reduce) return;
    gsap.utils.toArray<HTMLElement>(".glow-orb").forEach((orb, i) => {
      gsap.to(orb, {
        y: i % 2 ? 24 : -20,
        x: i % 2 ? -12 : 10,
        duration: 3 + i * 0.7,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
      });
    });
  });

  // Intro plays once the preloader hands over.
  useGsap(
    root,
    ({ reduce }) => {
      if (!ready) {
        gsap.set([".hero-line", ".hero-fade", ".hero-spline"], { opacity: 0 });
        return;
      }
      const d = reduce ? 0.01 : 1;
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(
        ".hero-spline",
        { opacity: 0, x: reduce ? 0 : 120 },
        { opacity: 1, x: 0, duration: 1.6 * d },
        0,
      )
        .fromTo(
          ".hero-line",
          { opacity: 0, y: reduce ? 0 : 50, filter: "blur(10px)" },
          { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.1 * d, stagger: 0.14, clearProps: "filter" },
          0.15,
        )
        .fromTo(
          ".hero-fade",
          { opacity: 0, y: reduce ? 0 : 30 },
          { opacity: 1, y: 0, duration: 0.9 * d, stagger: 0.12 },
          0.6,
        );
    },
    [ready],
  );

  return (
    <section
      id="home"
      ref={root}
      className="relative flex min-h-[min(100svh,62rem)] items-center overflow-hidden pt-28 pb-20"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div data-scroll data-scroll-speed="-0.12" className="absolute left-[6%] top-[22%]">
          <div className="glow-orb size-56 rounded-full bg-glow-violet/35 blur-[90px]" />
        </div>
        <div data-scroll data-scroll-speed="0.1" className="absolute right-[10%] top-[12%]">
          <div className="glow-orb size-72 rounded-full bg-glow-blue/35 blur-[110px]" />
        </div>
        <div data-scroll data-scroll-speed="-0.2" className="absolute bottom-[8%] left-[38%]">
          <div className="glow-orb size-40 rounded-full bg-glow/25 blur-[70px]" />
        </div>
      </div>

      <div className="hero-spline absolute inset-0 opacity-60 lg:left-[28%] lg:opacity-100">
        <iframe
          src="https://my.spline.design/orb-QbMhXwFssFYzeBP5jXlj9xC5/"
          title="Interactive 3D glowing orb"
          className="size-full border-0"
          loading="eager"
        />
        <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-background/70 via-transparent to-background lg:bg-linear-to-r lg:from-background lg:via-background/10 lg:to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-background to-transparent" />
      </div>

      <div className="grid-lines pointer-events-none absolute inset-0" />
      <div className="spotlight pointer-events-none absolute left-1/2 top-0 h-[80%] w-[min(900px,120vw)] -translate-x-1/2 opacity-50" />

      <div className="pointer-events-none relative mx-auto w-full max-w-6xl px-6">
        <div className="max-w-4xl text-center lg:text-left">
          <p className="hero-fade mb-6 inline-flex items-center gap-3 text-xs uppercase tracking-[0.32em] text-foreground/60">
            <span className="h-px w-8 bg-foreground/30" />
            Portfolio · 2026
            <span className="h-px w-8 bg-foreground/30 lg:hidden" />
          </p>
          <h1 className="text-[clamp(2.25rem,6.4vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.045em]">
            <span className="hero-line block text-foreground sm:whitespace-nowrap">Hi, I’m Kalaiyarasu –</span>
            <span className="hero-line text-gradient block pb-2">AI &amp; Data Science Student</span>
          </h1>
          <p className="hero-fade mx-auto mt-6 max-w-xl text-lg leading-relaxed text-foreground/65 lg:mx-0">
            I build data-driven tools that make everyday decisions smarter — like TutaMaps, which
            picks the safer, shadier walk instead of just the shortest one.
          </p>
          <div className="hero-fade mt-10 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("contact");
              }}
              {...pulseHover}
              className="btn-glow pointer-events-auto inline-flex rounded-full px-8 py-3.5 text-base font-medium"
            >
              Hire Me
            </a>
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("projects");
              }}
              className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-border px-6 py-3.5 text-base text-foreground/85 icon-glow"
            >
              See my work
              <ArrowDown weight="light" size={18} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
