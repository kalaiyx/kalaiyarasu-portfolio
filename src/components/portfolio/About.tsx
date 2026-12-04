import { useRef } from "react";
import gsap from "gsap";
import {
  FileC,
  FileCpp,
  FileJs,
  FilePy,
  FileSql,
  Leaf,
  MapTrifold,
  Path,
  type Icon,
} from "@phosphor-icons/react";
import portrait from "@/assets/kalaiyarasu-portrait.png.asset.json";
import { useGsap } from "@/hooks/use-gsap";

const skills: { label: string; icon: Icon }[] = [
  { label: "Python", icon: FilePy },
  { label: "C", icon: FileC },
  { label: "C++", icon: FileCpp },
  { label: "SQL (MySQL)", icon: FileSql },
  { label: "JavaScript", icon: FileJs },
  { label: "OpenStreetMap", icon: MapTrifold },
  { label: "OSRM", icon: Path },
  { label: "Leaflet", icon: Leaf },
];

const highlights = [
  { value: "4", label: "hackathons as team lead" },
  { value: "3", label: "Cisco certifications" },
  { value: "1st", label: "prize, IEEE Day 2026" },
];

export function About() {
  const root = useRef<HTMLElement>(null);

  useGsap(root, ({ reduce }) => {
    if (reduce) return;
    const trigger = { trigger: root.current, start: "top 72%" };
    gsap.fromTo(
      ".about-copy",
      { opacity: 0, y: 40, filter: "blur(12px)" },
      { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.1, ease: "power3.out", clearProps: "filter", scrollTrigger: trigger },
    );
    gsap.from(".about-photo", { opacity: 0, x: -90, duration: 1.2, ease: "power3.out", scrollTrigger: trigger });
    gsap.from(".skill", {
      opacity: 0,
      y: 24,
      scale: 0.85,
      duration: 0.6,
      stagger: 0.07,
      ease: "back.out(1.6)",
      scrollTrigger: { trigger: ".skill-grid", start: "top 88%" },
    });
  });

  return (
    <section id="about" ref={root} className="relative py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div className="about-photo flex justify-center">
          <div className="group relative">
            <div className="absolute -inset-6 rounded-full bg-glow-blue/40 blur-[70px] transition-opacity duration-500 group-hover:opacity-100 sm:opacity-70" />
            <div className="relative size-64 rounded-full bg-(image:--gradient-primary) p-[2px] shadow-(--shadow-glow) transition-transform duration-500 ease-out group-hover:-translate-y-3 group-hover:rotate-3 sm:size-80 lg:size-96">
              <div className="size-full overflow-hidden rounded-full bg-linear-to-b from-surface to-background">
                <img
                  src={portrait.url}
                  alt="Illustrated portrait of Kalaiyarasu"
                  width={660}
                  height={837}
                  loading="lazy"
                  className="size-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>

        <div>
          <div className="about-copy">
            <p className="text-xs uppercase tracking-[0.32em] text-glow">About</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">
              Curious about data, <span className="text-gradient">serious about shipping.</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-foreground/65">
              I’m a first-year B.Tech AI &amp; Data Science student at KIT, Coimbatore (2026–2030),
              looking for internships in AI/ML, data science and software development. I built
              TutaMaps, a live walking-route app that ranks routes on shade, lighting, safety and
              water instead of distance alone.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-foreground/65">
              I’m Cisco-certified in Python, C and C++, have led teams in four hackathons, and was
              selected as an Internshala Student Partner for KIT.
            </p>
            <dl className="mt-8 grid grid-cols-3 gap-3">
              {highlights.map((h) => (
                <div key={h.label} className="glass rounded-2xl p-4">
                  <dt className="sr-only">{h.label}</dt>
                  <dd>
                    <span className="text-gradient block text-3xl font-semibold tracking-tight">
                      {h.value}
                    </span>
                    <span className="mt-1 block text-xs leading-snug text-foreground/55">{h.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <ul className="skill-grid mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {skills.map(({ label, icon: SkillIcon }) => (
              <li
                key={label}
                className="skill glass icon-glow flex flex-col items-center gap-2 rounded-2xl px-3 py-5 text-center text-foreground/80"
              >
                <SkillIcon weight="light" size={32} />
                <span className="text-sm">{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
