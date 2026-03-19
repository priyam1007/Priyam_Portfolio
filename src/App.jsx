import { useEffect, useState } from "react";
import SectionHeading from "./components/SectionHeading";
import {
  aboutHighlights,
  competencies,
  contactLinks,
  credentials,
  education,
  experience,
  navLinks,
  profile,
  projects,
  services,
  spotlightCards,
  stats,
  toolbelt,
} from "./data/portfolio";

function App() {
  const [activeSection, setActiveSection] = useState("hero");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const revealNodes = document.querySelectorAll("[data-reveal]");
    const sectionNodes = document.querySelectorAll("section[id]");

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18, rootMargin: "0px 0px -5% 0px" },
    );

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries.find((entry) => entry.isIntersecting);

        if (visibleEntry?.target?.id) {
          setActiveSection(visibleEntry.target.id);
        }
      },
      { threshold: 0.45, rootMargin: "-20% 0px -45% 0px" },
    );

    revealNodes.forEach((node) => revealObserver.observe(node));
    sectionNodes.forEach((node) => sectionObserver.observe(node));

    return () => {
      revealObserver.disconnect();
      sectionObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    const closeMenu = () => setMenuOpen(false);
    window.addEventListener("resize", closeMenu);

    return () => {
      window.removeEventListener("resize", closeMenu);
    };
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[var(--bg)] text-white">
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="aurora aurora-one" />
        <div className="aurora aurora-two" />
        <div className="aurora aurora-three" />
        <div className="mesh-gradient" />
      </div>

      <header className="sticky top-0 z-50 px-4 pt-4 sm:px-6 lg:px-8">
        <div className="container-shell">
          <div className="glass-panel flex items-center justify-between px-4 py-3 sm:px-6">
            <a href="#hero" className="flex items-center gap-3">
              <span className="brand-mark">PS</span>
              <div>
                <p className="font-display text-lg font-semibold tracking-wide text-white">{profile.name}</p>
                <p className="text-xs uppercase tracking-[0.28em] text-slate-400">{profile.title}</p>
              </div>
            </a>

            <nav className="hidden items-center gap-2 lg:flex">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={["nav-pill", activeSection === link.id ? "nav-pill-active" : ""].join(" ")}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="hidden items-center gap-3 lg:flex">
              <a className="secondary-button" href={profile.github} target="_blank" rel="noreferrer">
                View GitHub
              </a>
              <a className="primary-button" href="#contact">
                Contact Me
              </a>
            </div>

            <button
              type="button"
              className="menu-button lg:hidden"
              onClick={() => setMenuOpen((current) => !current)}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
            >
              <span />
              <span />
              <span />
            </button>
          </div>

          {menuOpen ? (
            <div className="glass-panel mt-3 flex flex-col gap-3 p-4 lg:hidden">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className="nav-pill w-full justify-center"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <a
                className="secondary-button justify-center"
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                onClick={() => setMenuOpen(false)}
              >
                View GitHub
              </a>
              <a className="primary-button justify-center" href="#contact" onClick={() => setMenuOpen(false)}>
                Contact Me
              </a>
            </div>
          ) : null}
        </div>
      </header>

      <main className="pb-16">
        <section id="hero" className="relative px-4 pb-20 pt-10 sm:px-6 lg:px-8 lg:pb-28 lg:pt-14">
          <div className="container-shell">
            <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(420px,0.9fr)]">
              <div className="space-y-8">
                <div className="space-y-6" data-reveal>
                  <span className="eyebrow">{profile.title}</span>
                  <div className="space-y-5">
                    <h1 className="font-display text-5xl font-semibold leading-[0.95] text-white sm:text-6xl lg:text-7xl">
                      {profile.heroTitle}
                    </h1>
                    <p className="max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">{profile.heroDescription}</p>
                    <p className="max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">{profile.heroSupport}</p>
                  </div>
                </div>

                <div className="flex flex-col gap-4 sm:flex-row" data-reveal>
                  <a href="#projects" className="primary-button justify-center sm:justify-start">
                    Explore Projects
                  </a>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="secondary-button justify-center sm:justify-start"
                  >
                    GitHub Profile
                  </a>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  {stats.map((item) => (
                    <article key={item.label} className="stat-card" data-reveal>
                      <p className="font-display text-3xl font-semibold text-white">{item.value}</p>
                      <p className="mt-3 text-sm leading-6 text-slate-300">{item.label}</p>
                    </article>
                  ))}
                </div>
              </div>

              <div className="relative" data-reveal>
                <div className="hero-frame">
                  <div className="hero-ring hero-ring-one" />
                  <div className="hero-ring hero-ring-two" />
                  <div className="hero-core glass-panel">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-xs uppercase tracking-[0.28em] text-cyan-200/70">Current role</p>
                        <h2 className="mt-2 font-display text-3xl font-semibold text-white">{profile.currentRole}</h2>
                        <p className="mt-2 text-sm text-slate-300">{profile.currentCompany}</p>
                      </div>
                      <span className="status-chip">{profile.availability}</span>
                    </div>

                    <div className="mt-8 grid gap-4">
                      <div className="gradient-card">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Core focus</p>
                            <p className="mt-3 text-xl font-semibold text-white">
                              Fast, scalable UI delivery with strong product thinking, performance awareness, and
                              production-ready frontend execution.
                            </p>
                          </div>
                          <div className="mini-orb" />
                        </div>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        {spotlightCards.map((card, index) => (
                          <article
                            key={card.title}
                            className={`glass-panel p-5 ${index === 0 ? "sm:col-span-2" : ""}`}
                          >
                            <p className="text-xs uppercase tracking-[0.28em] text-slate-400">0{index + 1}</p>
                            <h3 className="mt-3 text-lg font-semibold text-white">{card.title}</h3>
                            <p className="mt-2 text-sm leading-6 text-slate-300">{card.body}</p>
                          </article>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="floating-badge floating-badge-left">{profile.location}</div>
                  <div className="floating-badge floating-badge-right">{profile.workRights}</div>
                </div>
              </div>
            </div>

            <div className="marquee-shell mt-14" data-reveal>
              <div className="marquee-track">
                {[...toolbelt, ...toolbelt].map((item, index) => (
                  <span key={`${item}-${index}`} className="tool-pill">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="container-shell space-y-12">
            <SectionHeading
              label="About me"
              title="Frontend-focused engineer with product instincts, dashboard experience, and a strong delivery mindset."
              description="I focus on building responsive, API-driven interfaces that make complex systems easier to use, especially across analytics, SaaS, and security-related workflows."
            />

            <div className="grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(320px,0.95fr)]">
              <article className="glass-panel p-8 sm:p-10" data-reveal>
                <div className="grid gap-6 md:grid-cols-2">
                  {aboutHighlights.map((item) => (
                    <div key={item.title} className="space-y-4">
                      <span className="eyebrow">{item.title}</span>
                      <p className="text-lg leading-8 text-slate-200">{item.body}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 space-y-4">
                  <span className="eyebrow">Core competencies</span>
                  <div className="flex flex-wrap gap-3">
                    {competencies.map((item) => (
                      <span key={item} className="detail-pill">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </article>

              <div className="grid gap-6">
                {education.map((item) => (
                  <article key={item.label} className="glass-panel p-7" data-reveal>
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{item.label}</p>
                    <p className="mt-4 text-2xl font-semibold text-white">{item.institution}</p>
                    <p className="mt-3 text-sm uppercase tracking-[0.2em] text-cyan-100">{item.meta}</p>
                    <p className="mt-4 text-sm leading-7 text-slate-300">{item.body}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="experience" className="px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="container-shell grid gap-12 xl:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
            <SectionHeading
              label="Experience + strengths"
              title="Hands-on experience across production dashboards, automation, and collaborative delivery."
              description="From financial SaaS reporting to current internship work and volunteer mentoring, the thread through my experience is solving real problems with reliable frontend execution and strong communication."
            />

            <div className="space-y-6">
              {experience.map((item) => (
                <article key={`${item.year}-${item.role}`} className="timeline-card" data-reveal>
                  <div className="timeline-dot" />
                  <div className="space-y-2">
                    <p className="text-xs uppercase tracking-[0.28em] text-cyan-200/70">{item.year}</p>
                    <h3 className="text-2xl font-semibold text-white">{item.role}</h3>
                    <p className="text-sm font-medium text-cyan-100">{item.company}</p>
                    <p className="text-sm leading-7 text-slate-300">{item.summary}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-1">
              {services.map((service) => (
                <article key={service.number} className="service-card" data-reveal>
                  <div className="flex items-start justify-between gap-4">
                    <span className="service-number">{service.number}</span>
                    <div className="service-line" />
                  </div>
                  <h3 className="mt-6 text-2xl font-semibold text-white">{service.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-slate-300">{service.description}</p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    {service.points.map((point) => (
                      <span key={point} className="detail-pill">
                        {point}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="container-shell space-y-12">
            <SectionHeading
              label="Selected projects"
              title="Selected work across analytics, AI-assisted UX, and security-focused workflows."
              description="These projects reflect the areas where I do my best work: responsive frontend systems, clear user flows, and interfaces that help users understand complex data quickly."
              align="center"
            />

            <div className="grid gap-6 xl:grid-cols-3">
              {projects.map((project, index) => (
                <article key={project.name} className="project-card" data-reveal>
                  <div className={`project-visual bg-gradient-to-br ${project.accent}`}>
                    <div className="project-grid" />
                    <div className="project-frost">
                      <span className="text-xs uppercase tracking-[0.28em] text-slate-200/80">{project.type}</span>
                      <div className="mt-4 space-y-2">
                        <p className="font-display text-2xl font-semibold text-white">{project.name}</p>
                        <p className="text-sm leading-6 text-slate-200/80">{project.preview}</p>
                      </div>
                    </div>
                    <div className="project-number">0{index + 1}</div>
                  </div>

                  <div className="space-y-5 p-7">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="text-2xl font-semibold text-white">{project.name}</h3>
                        <span className="detail-pill">{project.repoName}</span>
                      </div>
                      <p className="text-sm leading-7 text-slate-300">{project.summary}</p>
                    </div>
                    <p className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm leading-6 text-slate-200">
                      {project.impact}
                    </p>
                    <div className="flex flex-wrap gap-3">
                      {project.tags.map((tag) => (
                        <span key={tag} className="detail-pill">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="pt-2">
                      <a href={project.href} target="_blank" rel="noreferrer" className="secondary-button justify-center">
                        View Repository
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="container-shell space-y-12">
            <SectionHeading
              label="Credentials"
              title="Academic performance, recognition, and leadership that strengthen the technical profile."
              description="Beyond engineering experience, these highlights reinforce consistency, ownership, and the ability to perform well in both technical and team-facing environments."
              align="center"
            />

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {credentials.map((item) => (
                <article key={item.title} className="glass-panel p-8" data-reveal>
                  <p className="text-xs uppercase tracking-[0.28em] text-slate-400">{item.label}</p>
                  <h3 className="mt-4 text-2xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-3 text-sm uppercase tracking-[0.22em] text-cyan-100">{item.meta}</p>
                  <p className="mt-4 text-sm leading-7 text-slate-300">{item.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="container-shell">
            <div className="contact-shell">
              <div className="space-y-6" data-reveal>
                <span className="eyebrow">Contact</span>
                <h2 className="font-display text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
                  Let&apos;s build frontend experiences that are fast, reliable, and easy to use.
                </h2>
                <p className="max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                  I&apos;m based in {profile.location}, open to frontend and product-oriented software engineering
                  opportunities, and currently have full Australian work rights. The quickest way to reach me is by email or
                  LinkedIn.
                </p>
                <div className="flex flex-col gap-4 sm:flex-row">
                  <a className="primary-button justify-center sm:justify-start" href={`mailto:${profile.email}`}>
                    {profile.email}
                  </a>
                  <a
                    className="secondary-button justify-center sm:justify-start"
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                  >
                    LinkedIn Profile
                  </a>
                </div>
              </div>

              <div className="grid gap-4" data-reveal>
                {contactLinks.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                    className="contact-card"
                  >
                    <span className="text-xs uppercase tracking-[0.28em] text-slate-400">{item.label}</span>
                    <span className="mt-3 text-lg font-semibold text-white">{item.value}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
