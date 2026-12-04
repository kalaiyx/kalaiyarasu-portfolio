import { useEffect, useState } from "react";
import { List, X } from "@phosphor-icons/react";
import { sections, site } from "@/lib/site";
import { scrollToSection } from "@/lib/smooth-scroll";

export function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    scrollToSection(id);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
        <nav
          aria-label="Main"
          className="glass mx-auto flex max-w-6xl items-center justify-between rounded-full px-4 py-2.5 sm:px-6"
        >
          <a href="#home" onClick={go("home")} className="flex items-center gap-2.5">
            <img src="/favicon.svg" alt="" width={28} height={28} className="size-7 rounded-lg" />
            <span className="text-sm font-medium tracking-tight text-foreground">{site.name}</span>
          </a>
          <ul className="hidden items-center gap-8 md:flex">
            {sections.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  onClick={go(s.id)}
                  className="text-sm text-foreground/65 transition-colors hover:text-glow"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            onClick={go("contact")}
            className="hidden rounded-full border border-border px-4 py-1.5 text-sm text-foreground/90 icon-glow md:inline-flex"
          >
            Hire Me
          </a>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="relative z-[60] inline-flex size-10 items-center justify-center rounded-full border border-border text-foreground md:hidden"
          >
            {open ? <X weight="light" size={22} /> : <List weight="light" size={22} />}
          </button>
        </nav>
      </header>

      <div
        id="mobile-menu"
        inert={!open}
        className={`fixed inset-0 z-40 flex flex-col justify-center bg-background/95 px-8 backdrop-blur-xl transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] md:hidden ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="starfield pointer-events-none absolute inset-0 opacity-60" />
        <ul className="relative space-y-6">
          {sections.map((s, i) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                onClick={go(s.id)}
                className="flex items-baseline gap-4 text-4xl font-semibold tracking-[-0.03em] text-foreground"
              >
                <span className="text-sm font-light text-glow">0{i + 1}</span>
                {s.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          onClick={go("contact")}
          className="btn-glow relative mt-12 inline-flex w-fit rounded-full px-7 py-3 text-base font-medium"
        >
          Hire Me
        </a>
      </div>
    </>
  );
}
