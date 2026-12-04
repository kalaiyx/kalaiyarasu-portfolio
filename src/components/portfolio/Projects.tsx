import { useRef } from "react";
import gsap from "gsap";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChartLineUp,
  FileJs,
  FilePy,
  Fingerprint,
  Leaf,
  MapPin,
  MapTrifold,
  Path,
  PhoneCall,
  Timer,
  Trophy,
  type Icon,
} from "@phosphor-icons/react";
import tutamapsCover from "@/assets/tutamaps-cover.jpeg.asset.json";
import clonendCover from "@/assets/clonend-cover.jpeg.asset.json";
import { pulseHover, useGsap } from "@/hooks/use-gsap";
import { site } from "@/lib/site";

type Tech = { label: string; icon: Icon };

function Tile({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl border border-border bg-background/40 p-5 ${className}`}>
      {children}
    </div>
  );
}

function TechStack({ items }: { items: Tech[] }) {
  return (
    <Tile>
      <p className="text-xs uppercase tracking-[0.24em] text-foreground/50">Tech stack</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {items.map(({ label, icon: TechIcon }) => (
          <li
            key={label}
            className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-sm text-foreground/80"
          >
            <TechIcon weight="light" size={18} className="text-glow" />
            {label}
          </li>
        ))}
      </ul>
    </Tile>
  );
}

function ProjectCard(props: {
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  href: string;
  cta: string;
  tech: Tech[];
  children: React.ReactNode;
}) {
  return (
    <article className="project-card glass glow-card w-[86vw] shrink-0 snap-center rounded-3xl p-4 sm:w-[78vw] sm:p-5 lg:w-[min(66rem,74vw)]">
      <div className="grid gap-4 lg:grid-cols-12">
        <div className="self-start overflow-hidden rounded-2xl border border-border lg:col-span-7">
          <img
            src={props.image}
            alt={props.imageAlt}
            width={1600}
            height={892}
            loading="lazy"
            className="aspect-[1600/892] h-auto w-full object-cover"
          />
        </div>
        <div className="flex flex-col justify-between gap-6 p-2 lg:col-span-5 lg:p-4">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-glow">{props.tag}</p>
            <h3 className="mt-3 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
              {props.title}
            </h3>
            <p className="mt-1 text-base text-foreground/80">{props.subtitle}</p>
            <p className="mt-4 text-[0.95rem] leading-relaxed text-foreground/60">
              {props.description}
            </p>
          </div>
          <a
            href={props.href}
            target="_blank"
            rel="noopener noreferrer"
            {...pulseHover}
            className="btn-glow inline-flex w-fit items-center gap-2 rounded-full px-6 py-3 text-sm font-medium"
          >
            {props.cta}
            <ArrowUpRight weight="light" size={18} />
          </a>
        </div>
        <div className="grid gap-4 sm:grid-cols-3 lg:col-span-12">
          {props.children}
          <TechStack items={props.tech} />
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGsap(root, ({ reduce }) => {
    if (reduce) return;
    gsap.from(".projects-head", {
      opacity: 0,
      y: 40,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: { trigger: root.current, start: "top 75%" },
    });
    gsap.from(".project-card", {
      opacity: 0,
      y: 70,
      scale: 0.94,
      duration: 1,
      stagger: 0.2,
      ease: "power3.out",
      scrollTrigger: { trigger: ".projects-track", start: "top 82%" },
    });
  });

  const slide = (direction: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <section id="projects" ref={root} className="relative py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-24 size-96 rounded-full bg-glow-violet/20 blur-[130px]"
      />
      <div className="projects-head mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-6 px-6">
        <div>
          <p className="text-xs uppercase tracking-[0.32em] text-glow">Projects</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">
            Things I’ve <span className="text-gradient">built and pitched.</span>
          </h2>
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            aria-label="Previous project"
            onClick={() => slide(-1)}
            className="icon-glow inline-flex size-11 items-center justify-center rounded-full border border-border text-foreground/80"
          >
            <ArrowLeft weight="light" size={20} />
          </button>
          <button
            type="button"
            aria-label="Next project"
            onClick={() => slide(1)}
            className="icon-glow inline-flex size-11 items-center justify-center rounded-full border border-border text-foreground/80"
          >
            <ArrowRight weight="light" size={20} />
          </button>
        </div>
      </div>

      <div
        ref={track}
        tabIndex={0}
        role="region"
        aria-label="Projects, scroll sideways"
        className="projects-track no-scrollbar mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto px-[max(1.5rem,calc((100vw_-_72rem)/2_+_1.5rem))] pt-4 pb-12 outline-hidden"
      >
        <ProjectCard
          tag="Team Quantuxx · Team lead"
          title="TutaMaps"
          subtitle="Safer, shadier walking route recommender"
          description="A browser app that scores every walking route from 0 to 100 on safety, tree cover, lighting, water and directness. Heat and Night modes change the weights, so the best walk at noon isn’t the best walk at midnight."
          image={tutamapsCover.url}
          imageAlt="TutaMaps cover showing a glowing 3D map with a highlighted walking route"
          href={site.tutamaps}
          cta="View Live"
          tech={[
            { label: "Python", icon: FilePy },
            { label: "JavaScript", icon: FileJs },
            { label: "OpenStreetMap", icon: MapTrifold },
            { label: "OSRM", icon: Path },
            { label: "Leaflet", icon: Leaf },
          ]}
        >
          <Tile>
            <p className="text-xs uppercase tracking-[0.24em] text-foreground/50">Demo route score</p>
            <div className="mt-4 space-y-3">
              <div>
                <div className="flex items-baseline justify-between text-sm text-foreground/60">
                  <span>Shortest route</span>
                  <span className="text-xl font-semibold text-foreground/80">54</span>
                </div>
                <div className="mt-1.5 h-1.5 rounded-full bg-foreground/10">
                  <div className="h-full w-[54%] rounded-full bg-foreground/40" />
                </div>
              </div>
              <div>
                <div className="flex items-baseline justify-between text-sm text-foreground/60">
                  <span>TutaMaps’ pick</span>
                  <span className="text-gradient text-xl font-semibold">88</span>
                </div>
                <div className="mt-1.5 h-1.5 rounded-full bg-foreground/10">
                  <div className="h-full w-[88%] rounded-full bg-(image:--gradient-primary) shadow-[0_0_14px_0_var(--glow)]" />
                </div>
              </div>
            </div>
          </Tile>
          <Tile>
            <Trophy weight="light" size={30} className="text-glow" />
            <p className="mt-3 text-lg font-medium tracking-tight">First Prize</p>
            <p className="mt-1 text-sm leading-relaxed text-foreground/60">
              IEEE Day 2026 Idea Arena, KIT
            </p>
          </Tile>
        </ProjectCard>

        <ProjectCard
          tag="Hackathon concept"
          title="ClonEnd"
          subtitle="Aadhaar fingerprint-cloning fraud prevention"
          description="A three-lock design that blocks withdrawals made with cloned fingerprints. Presented as a 24-hour build plan with a Streamlit demo outline."
          image={clonendCover.url}
          imageAlt="ClonEnd cover showing glowing violet interface panels"
          href={site.clonend}
          cta="View Project"
          tech={[
            { label: "Python", icon: FilePy },
            { label: "Streamlit", icon: ChartLineUp },
          ]}
        >
          <Tile>
            <p className="text-xs uppercase tracking-[0.24em] text-foreground/50">Three locks</p>
            <ul className="mt-4 space-y-3 text-sm text-foreground/75">
              <li className="flex items-center gap-3">
                <Fingerprint weight="light" size={22} className="shrink-0 text-glow" />
                Finger liveness check
              </li>
              <li className="flex items-center gap-3">
                <MapPin weight="light" size={22} className="shrink-0 text-glow" />
                Location match
              </li>
              <li className="flex items-center gap-3">
                <PhoneCall weight="light" size={22} className="shrink-0 text-glow" />
                Owner confirmation by voice call
              </li>
            </ul>
          </Tile>
          <Tile>
            <Timer weight="light" size={30} className="text-glow" />
            <p className="mt-3 text-lg font-medium tracking-tight">24-hour build plan</p>
            <p className="mt-1 text-sm leading-relaxed text-foreground/60">
              With a Streamlit demo outline ready to build
            </p>
          </Tile>
        </ProjectCard>
      </div>
    </section>
  );
}
