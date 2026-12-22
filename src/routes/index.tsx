import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowUpRight,
  BookOpen,
  FileText,
  Github,
  GraduationCap,
  IndianRupee,
  Mail,
  Scale,
  Users,
  type LucideIcon,
} from "lucide-react";

import { projects, site, siteMeta, type Project, type ProjectKey } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: siteMeta.title },
      { name: "description", content: site.description },
      { property: "og:title", content: siteMeta.ogTitle },
      { property: "og:description", content: site.ogDescription },
      { property: "og:type", content: "website" },
      { property: "og:url", content: site.url },
      { property: "og:image", content: site.ogImage },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: siteMeta.ogImageAlt },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: siteMeta.ogTitle },
      { name: "twitter:description", content: site.ogDescription },
      { name: "twitter:image", content: site.ogImage },
      { name: "twitter:image:alt", content: siteMeta.ogImageAlt },
    ],
  }),
  component: Index,
});

const projectIcons: Record<ProjectKey, LucideIcon> = {
  leaders: Users,
  constitution: BookOpen,
  rights: Scale,
  budget: IndianRupee,
  policies: FileText,
  classroom: GraduationCap,
};

const navLinks = [
  { href: "#projects", label: "Projects" },
  { href: "#principles", label: "Principles" },
  { href: "#about", label: "About" },
  { href: "#connect", label: "Connect" },
];

function Index() {
  return (
    <div
      id="top"
      className="min-h-screen overflow-x-clip bg-background text-foreground antialiased"
    >
      <Header />
      <main>
        <Hero />
        <ProjectsSection />
        <Principles />
        <AboutSection />
        <ConnectSection />
      </main>
      <Footer />
    </div>
  );
}

function Logo() {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className="h-8 w-8 shrink-0">
      <rect width="32" height="32" rx="7" className="fill-primary" />
      <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className="text-indigo-200">
        <line x1="16" y1="16" x2="16" y2="7.5" />
        <line x1="16" y1="16" x2="23.4" y2="11.75" />
        <line x1="16" y1="16" x2="23.4" y2="20.25" />
        <line x1="16" y1="16" x2="16" y2="24.5" />
        <line x1="16" y1="16" x2="8.6" y2="20.25" />
        <line x1="16" y1="16" x2="8.6" y2="11.75" />
      </g>
      <circle cx="16" cy="16" r="3.4" className="fill-primary-foreground" />
      <circle cx="16" cy="7.5" r="1.9" className="fill-indigo-200" />
      <circle cx="23.4" cy="11.75" r="1.9" className="fill-indigo-200" />
      <circle cx="23.4" cy="20.25" r="1.9" className="fill-indigo-200" />
      <circle cx="16" cy="24.5" r="1.9" className="fill-indigo-200" />
      <circle cx="8.6" cy="20.25" r="1.9" className="fill-indigo-200" />
      <circle cx="8.6" cy="11.75" r="1.9" className="fill-indigo-200" />
    </svg>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <Logo />
          <span className="text-sm font-semibold tracking-tight text-foreground">
            {site.shortName}
          </span>
        </a>

        <nav aria-label="Primary" className="flex items-center gap-3 sm:gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-sm text-xs font-medium text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:text-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative border-b border-border">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-12 lg:py-14">
        <div className="grid items-center gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-7">
            <div className="inline-flex items-center rounded-full border border-indigo-200 bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
              Independent civic-tech umbrella
            </div>
            <h1 className="mt-5 text-balance text-4xl font-semibold tracking-tight text-foreground md:text-5xl lg:text-6xl">
              Smart India Movement.
            </h1>
            <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
              SIM is a collection of independent yet connected initiatives focused on civic
              awareness, governance, education, public knowledge, and informed citizenship.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                Explore projects
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#principles"
                className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                What we stand for
              </a>
            </div>
          </div>
          <div className="md:col-span-5">
            <NodeDiagram />
          </div>
        </div>
      </div>
    </section>
  );
}

const diagramAngles: Record<ProjectKey, number> = {
  leaders: -90,
  constitution: -30,
  rights: 30,
  budget: 90,
  policies: 150,
  classroom: 210,
};

function NodeDiagram() {
  const cx = 50;
  const cy = 50;
  const radius = 32;

  const nodes = projects.map((project) => {
    const angleRad = (diagramAngles[project.key] * Math.PI) / 180;
    const x = cx + radius * Math.cos(angleRad);
    const y = cy + radius * Math.sin(angleRad);
    return {
      ...project,
      x,
      y,
      Icon: projectIcons[project.key],
    };
  });

  return (
    <div
      className="relative mx-auto aspect-square w-full max-w-[310px] sm:max-w-[360px]"
      role="navigation"
      aria-label="Jump to planned SIM projects"
    >
      <svg
        viewBox="0 0 100 100"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <circle
          cx={cx}
          cy={cy}
          r={radius}
          fill="none"
          className="stroke-slate-300"
          strokeWidth="0.45"
          strokeDasharray="1.5 1.5"
        />
        {nodes.map((node) => (
          <line
            key={node.key}
            x1={cx}
            y1={cy}
            x2={node.x}
            y2={node.y}
            className="stroke-slate-400"
            strokeWidth="0.55"
          />
        ))}
        <circle
          cx={cx}
          cy={cy}
          r="11.5"
          className="fill-primary stroke-primary"
          strokeWidth="0.6"
        />
      </svg>

      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
        <div className="text-[10px] font-medium uppercase tracking-[0.16em] text-indigo-200">
          Hub
        </div>
        <div className="text-sm font-semibold tracking-tight text-primary-foreground">
          {site.shortName}
        </div>
      </div>

      {nodes.map((node) => (
        <a
          key={node.key}
          href={`#${node.id}`}
          aria-label={`Jump to ${node.name}`}
          className="group absolute -translate-x-1/2 -translate-y-1/2 rounded-full focus-visible:outline-none"
          style={{ left: `${node.x}%`, top: `${node.y}%` }}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-slate-400 bg-background text-primary shadow-sm transition-colors group-hover:border-primary group-hover:bg-accent group-focus-visible:border-primary group-focus-visible:bg-accent group-focus-visible:ring-2 group-focus-visible:ring-ring group-focus-visible:ring-offset-2 sm:h-11 sm:w-11">
            <node.Icon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" aria-hidden="true" />
          </span>
          <span className="pointer-events-none absolute left-1/2 top-full mt-1.5 -translate-x-1/2 whitespace-nowrap text-[10px] font-medium tracking-wide text-muted-foreground transition-colors group-hover:text-primary group-focus-visible:text-primary sm:text-[11px]">
            {node.shortLabel}
          </span>
        </a>
      ))}
    </div>
  );
}

function ProjectsSection() {
  return (
    <section id="projects" className="scroll-mt-14 border-b border-border">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-18">
        <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <div className="text-xs font-medium uppercase tracking-[0.16em] text-primary">
              Projects
            </div>
            <h2 className="mt-2.5 text-3xl font-semibold tracking-tight md:text-4xl">
              An ecosystem of civic tools.
            </h2>
            <p className="mt-3 text-muted-foreground">
              Each project under SIM is planned to stand on its own, while contributing to a shared
              body of public knowledge.
            </p>
          </div>
          <div className="text-sm font-medium text-muted-foreground">
            {projects.length} projects in development
          </div>
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const Icon = projectIcons[project.key];

  return (
    <article
      id={project.id}
      className="flex scroll-mt-20 flex-col gap-5 bg-card p-6 target:bg-accent/60 md:p-7"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-md border border-border bg-background text-primary">
          <Icon className="h-4 w-4" aria-hidden="true" />
        </div>
        <span className="inline-flex items-center rounded-full border border-border bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
          In development
        </span>
      </div>

      <div className="flex-1">
        <h3 className="text-lg font-semibold tracking-tight text-foreground">{project.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
      </div>
    </article>
  );
}

function Principles() {
  const items = [
    {
      title: "Independent",
      body: "Not aligned with any party, government, or commercial interest.",
    },
    {
      title: "Open",
      body: "Projects are being designed around public data, open standards, and transparent methods.",
    },
    {
      title: "Durable",
      body: "Designed as long-term public infrastructure, not a campaign.",
    },
  ];
  return (
    <section id="principles" className="scroll-mt-14 border-b border-border">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-18">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="text-xs font-medium uppercase tracking-[0.16em] text-primary">
              Principles
            </div>
            <h2 className="mt-2.5 text-3xl font-semibold tracking-tight">
              Quiet, careful, and built to last.
            </h2>
          </div>
          <div className="grid gap-px overflow-hidden rounded-xl border border-border bg-border md:col-span-8 md:grid-cols-3">
            {items.map((it) => (
              <div key={it.title} className="bg-card p-6 md:p-7">
                <h3 className="text-sm font-semibold tracking-tight text-foreground">{it.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{it.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="scroll-mt-14 border-b border-border">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-18">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="text-xs font-medium uppercase tracking-[0.16em] text-primary">
              About
            </div>
            <h2 className="mt-2.5 text-3xl font-semibold tracking-tight">Why SIM exists.</h2>
          </div>

          <div className="grid gap-px overflow-hidden rounded-xl border border-border bg-border md:col-span-8 md:grid-cols-2">
            <div className="bg-card p-6 md:p-7">
              <h3 className="text-sm font-semibold tracking-tight text-foreground">
                About the builder
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Smart India Movement is an independent initiative started by {site.author}.
              </p>
              <a
                href={`mailto:${site.email}`}
                className="mt-4 inline-flex items-center gap-2 rounded-sm text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{site.email}</span>
              </a>
            </div>

            <div id="data-methods" className="scroll-mt-20 bg-card p-6 md:p-7">
              <h3 className="text-sm font-semibold tracking-tight text-foreground">
                Data and methods
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                All six projects are currently in development. Sources, datasets, and methodology
                notes will be listed clearly as each project launches.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ConnectSection() {
  return (
    <section id="connect" className="scroll-mt-14 border-b border-border">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-18">
        <div className="mb-8 max-w-2xl">
          <div className="text-xs font-medium uppercase tracking-[0.16em] text-primary">
            Connect
          </div>
          <h2 className="mt-2.5 text-3xl font-semibold tracking-tight md:text-4xl">
            Follow the movement.
          </h2>
          <p className="mt-3 text-muted-foreground">
            Follow progress and reach out directly while the first projects are being built.
          </p>
        </div>

        <a
          href={site.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex max-w-md flex-col gap-5 rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/50 hover:bg-accent/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 md:p-7"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-md border border-border bg-background text-primary">
              <Github className="h-4 w-4" aria-hidden="true" />
            </div>
            <ArrowUpRight
              className="h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
              aria-hidden="true"
            />
          </div>
          <div>
            <h3 className="text-lg font-semibold tracking-tight text-foreground">GitHub</h3>
            <p className="mt-1 font-mono text-xs text-muted-foreground">piyush0077sh</p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Code for SIM projects.
            </p>
          </div>
        </a>

        <p className="mt-5 text-sm text-muted-foreground">More channels coming soon.</p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="contact" className="bg-background">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <Logo />
            <div className="flex flex-col leading-tight">
              <span className="text-sm font-semibold tracking-tight text-foreground">
                {site.name}
              </span>
              <span className="text-xs text-muted-foreground">{site.tagline}</span>
            </div>
          </div>

          <a
            href={`mailto:${site.email}`}
            className="inline-flex items-center gap-2 rounded-sm text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{site.email}</span>
          </a>
        </div>

        <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
          SIM is an independent initiative and is not affiliated with the Government of India.
        </p>

        <div className="mt-6 flex flex-col items-start justify-between gap-3 border-t border-border pt-5 text-xs text-muted-foreground md:flex-row md:items-center">
          <div>
            © {new Date().getFullYear()} {site.name}.
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>Made for the public good.</span>
            <span className="hidden text-border md:inline" aria-hidden="true">
              ·
            </span>
            <span>
              Built by{" "}
              <a
                href={site.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-sm font-medium text-foreground underline-offset-2 transition-colors hover:text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                {site.author}
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
