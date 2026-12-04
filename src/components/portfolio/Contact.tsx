import { useRef, useState } from "react";
import gsap from "gsap";
import { GithubLogo, LinkedinLogo, PaperPlaneTilt } from "@phosphor-icons/react";
import { pulseHover, useGsap } from "@/hooks/use-gsap";
import { buildMailto, contactSchema } from "@/lib/contact";
import { site } from "@/lib/site";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

export function SocialLinks({ size = 22 }: { size?: number }) {
  return (
    <ul className="flex gap-3">
      <li>
        <a
          href={site.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="icon-glow inline-flex size-12 items-center justify-center rounded-full border border-border text-foreground/80"
        >
          <GithubLogo weight="light" size={size} />
        </a>
      </li>
      <li>
        <a
          href={site.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="icon-glow inline-flex size-12 items-center justify-center rounded-full border border-border text-foreground/80"
        >
          <LinkedinLogo weight="light" size={size} />
        </a>
      </li>
    </ul>
  );
}

export function Contact() {
  const root = useRef<HTMLElement>(null);
  const submit = useRef<HTMLButtonElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  useGsap(root, ({ reduce }) => {
    if (reduce) return;
    const trigger = { trigger: root.current, start: "top 72%" };
    gsap.from(".contact-copy", { opacity: 0, y: 40, duration: 1, ease: "power3.out", scrollTrigger: trigger });
    gsap.from(".contact-field", {
      opacity: 0,
      x: -50,
      duration: 0.8,
      stagger: 0.12,
      ease: "power3.out",
      scrollTrigger: trigger,
    });
    gsap.to(".submit-halo", {
      opacity: 0.9,
      scale: 1.12,
      duration: 1.6,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  });

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const parsed = contactSchema.safeParse({
      name: data.get("name"),
      email: data.get("email"),
      message: data.get("message"),
    });
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if ((key === "name" || key === "email" || key === "message") && !next[key]) {
          next[key] = issue.message;
        }
      }
      setErrors(next);
      setSent(false);
      return;
    }
    setErrors({});
    setSent(true);
    if (submit.current) {
      gsap.fromTo(
        submit.current,
        { scale: 0.9 },
        { scale: 1, duration: 0.9, ease: "elastic.out(1.1, 0.4)", overwrite: true },
      );
    }
    window.location.href = buildMailto(site.email, parsed.data);
  };

  const fieldError = (key: keyof Errors) =>
    errors[key] ? (
      <p id={`${key}-error`} className="mt-1.5 text-sm text-destructive">
        {errors[key]}
      </p>
    ) : null;

  return (
    <section id="contact" ref={root} className="relative py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-1/3 size-96 rounded-full bg-glow-blue/20 blur-[130px]"
      />
      <div className="relative mx-auto grid max-w-6xl gap-14 px-6 lg:grid-cols-2 lg:gap-20">
        <div className="contact-copy">
          <p className="text-xs uppercase tracking-[0.32em] text-glow">Contact</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">
            Let’s build <span className="text-gradient">something useful.</span>
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-foreground/65">
            I’m open to internships in AI/ML, data science and software development. Send a note
            and I’ll get back to you.
          </p>
          <a
            href={`mailto:${site.email}`}
            className="mt-6 inline-block text-lg text-foreground/90 underline decoration-glow/50 underline-offset-4 transition-colors hover:text-glow"
          >
            {site.email}
          </a>
          <div className="mt-8">
            <SocialLinks />
          </div>
        </div>

        <form onSubmit={onSubmit} noValidate className="glass space-y-5 rounded-3xl p-6 sm:p-8">
          <div className="contact-field">
            <label htmlFor="name" className="mb-2 block text-sm text-foreground/70">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              maxLength={100}
              placeholder="Your name"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
              className="field"
            />
            {fieldError("name")}
          </div>
          <div className="contact-field">
            <label htmlFor="email" className="mb-2 block text-sm text-foreground/70">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              maxLength={255}
              placeholder="you@company.com"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
              className="field"
            />
            {fieldError("email")}
          </div>
          <div className="contact-field">
            <label htmlFor="message" className="mb-2 block text-sm text-foreground/70">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              maxLength={1000}
              placeholder="Tell me about the role or project"
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "message-error" : undefined}
              className="field resize-none"
            />
            {fieldError("message")}
          </div>
          <div className="contact-field flex flex-wrap items-center gap-4">
            <span className="relative inline-flex">
              <span
                aria-hidden="true"
                className="submit-halo absolute inset-0 rounded-full bg-glow-blue/50 opacity-40 blur-xl"
              />
              <button
                ref={submit}
                type="submit"
                {...pulseHover}
                className="btn-glow relative inline-flex items-center gap-2 rounded-full px-7 py-3 text-base font-medium"
              >
                Send message
                <PaperPlaneTilt weight="light" size={18} />
              </button>
            </span>
            <p role="status" className="text-sm text-foreground/65">
              {sent ? "Your email app is opening with the message ready to send." : ""}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
