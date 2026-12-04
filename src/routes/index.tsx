import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { About } from "@/components/portfolio/About";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";
import { Hero } from "@/components/portfolio/Hero";
import { Nav } from "@/components/portfolio/Nav";
import { Preloader } from "@/components/portfolio/Preloader";
import { Projects } from "@/components/portfolio/Projects";
import { useSmoothScroll } from "@/hooks/use-gsap";

const title = "Kalaiyarasu K — AI & Data Science Student";
const description =
  "Portfolio of Kalaiyarasu K, a B.Tech AI & Data Science student at KIT, Coimbatore. See TutaMaps, ClonEnd and get in touch about internships.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [ready, setReady] = useState(false);
  const page = useRef<HTMLDivElement>(null);
  useSmoothScroll();

  // Main content fades in as the preloader leaves.
  useEffect(() => {
    if (!ready || !page.current) return;
    const tween = gsap.fromTo(
      page.current,
      { opacity: 0 },
      { opacity: 1, duration: 1.2, ease: "power2.out", clearProps: "opacity" },
    );
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.refresh();
    return () => {
      tween.kill();
    };
  }, [ready]);

  return (
    <div className="relative min-h-svh bg-background">
      <Preloader onDone={() => setReady(true)} />
      <div className="starfield pointer-events-none fixed inset-0 opacity-60" aria-hidden="true" />
      <div ref={page} className="relative">
        <Nav />
        <main>
          <Hero ready={ready} />
          <About />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}
