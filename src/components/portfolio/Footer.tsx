import { useRef } from "react";
import gsap from "gsap";
import { useGsap } from "@/hooks/use-gsap";
import { sections, site } from "@/lib/site";
import { scrollToSection } from "@/lib/smooth-scroll";
import { SocialLinks } from "./Contact";

// Fixed positions so the server and browser render the same particles.
const particles = Array.from({ length: 22 }, (_, i) => ({
  left: (i * 37 + 11) % 100,
  top: (i * 53 + 7) % 100,
  size: 2 + (i % 4),
}));

export function Footer() {
  const root = useRef<HTMLElement>(null);

  useGsap(root, ({ reduce }) => {
    if (reduce) return;
    gsap.fromTo(
      ".footer-inner",
      { opacity: 0, y: 60, filter: "blur(10px)" },
      {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 1.1,
        ease: "power3.out",
        clearProps: "filter",
        scrollTrigger: { trigger: root.current, start: "top 95%" },
      },
    );
    gsap.utils.toArray<HTMLElement>(".particle").forEach((p) => {
      gsap.to(p, {
        y: gsap.utils.random(-50, -18),
        x: gsap.utils.random(-14, 14),
        opacity: gsap.utils.random(0.25, 0.9),
        duration: gsap.utils.random(2.5, 5.5),
        delay: gsap.utils.random(0, 2),
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    });
  });

  return (
    <footer ref={root} className="relative overflow-hidden border-t border-border py-14">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {particles.map((p, i) => (
          <span
            key={i}
            className="particle absolute rounded-full bg-glow opacity-40 shadow-[0_0_12px_2px_var(--glow)]"
            style={{ left: `${p.left}%`, top: `${p.top}%`, width: p.size, height: p.size }}
          />
        ))}
      </div>
      <div className="footer-inner relative mx-auto flex max-w-6xl flex-col items-center gap-8 px-6 md:flex-row md:justify-between">
        <p className="text-sm text-foreground/55">© 2026 {site.name} K. Built with curiosity.</p>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap justify-center gap-x-7 gap-y-2">
            {sections.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(s.id);
                  }}
                  className="text-sm text-foreground/65 transition-colors hover:text-glow"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <SocialLinks size={20} />
      </div>
    </footer>
  );
}
