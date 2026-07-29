import Image from "next/image";

const stack = [
  {
    label: "Frontend",
    tags: ["React", "Next.js", "Tailwind CSS"],
    variant: "accent" as const,
  },
  {
    label: "Tooling / workflow",
    tags: ["Cursor", "VS Code", "Vercel", "Git / GitHub", "Git LFS", "Claude"],
    variant: "neutral" as const,
  },
  {
    label: "CMS",
    tags: ["WordPress", "Elementor"],
    variant: "neutral" as const,
  },
  {
    label: "Marketing / analytics",
    tags: ["GA4", "GTM", "Meta Pixel", "Mailchimp", "Zoho"],
    variant: "neutral" as const,
  },
];

const projects = [
  {
    href: "https://tiki-pied.vercel.app/",
    image: "/projects/tiki.png",
    alt: "Tiki website",
    kicker: "Cross-border payments",
    title: "Tiki",
    body: "Built and maintained the website, with country-based rerouting, SEO, a lifecycle event tracking framework, and an incentive strategy across activation, loyalty, and win-back.",
    meta: "tiki-pied.vercel.app →",
  },
  {
    href: "https://kolomoni-relaunch.vercel.app/",
    image: "/projects/kolomoni.png",
    alt: "Kolomoni website",
    kicker: "Personal banking",
    title: "Kolomoni",
    body: "Built the website and connected endpoints to pull live data from the API onto the landing page, plus SEO and launch-countdown optimization.",
    meta: "kolomoni-relaunch.vercel.app →",
  },
  {
    href: "https://capitalsageholdings.com",
    image: "/projects/capitalsage.png",
    alt: "CapitalSage Holdings website",
    kicker: "Corporate conglomerate",
    title: "CapitalSage Holdings",
    body: "Rebuilt the corporate site in Next.js, migrating off WordPress/Elementor — resolving a hydration bug from browser-extension DOM injection and deployment issues on Vercel.",
    meta: "capitalsageholdings.com →",
  },
  {
    href: "https://johnvents.com",
    image: "/projects/johnvents.png",
    alt: "Johnvents Group website",
    kicker: "FMCG",
    title: "Johnvents Group",
    body: "Built and maintained the website for this FMCG company, with SEO handled throughout.",
    meta: "johnvents.com →",
  },
  {
    href: "https://tiki-pied.vercel.app/ng",
    image: "/projects/tiki-ng.png",
    alt: "Tiki Nigeria website",
    kicker: "Cross-border payments",
    title: "Tiki — Nigeria",
    body: "The Nigeria-market variant of the Tiki site: local rerouting, rates, and copy tuned for moving money across Nigeria and the continent.",
    meta: "tiki-pied.vercel.app/ng →",
  },
  {
    href: "https://tiki-pied.vercel.app/ca",
    image: "/projects/tiki-ca.png",
    alt: "Tiki Canada website",
    kicker: "Cross-border payments",
    title: "Tiki — Canada",
    body: "The Canada-market variant: positioning Tiki as a financial home for the Canadian diaspora sending money back to Nigeria.",
    meta: "tiki-pied.vercel.app/ca →",
  },
  {
    href: "https://www.regiusassetmanagement.com",
    image: "/projects/regius.png",
    alt: "Regius Asset Management website",
    kicker: "Asset management",
    title: "Regius Asset Management",
    body: "Built the Nigerian investment firm's website, with a Mailchimp lifecycle flow and GA4/GTM tracking behind it.",
    meta: "regiusassetmanagement.com →",
  },
  {
    href: null,
    image: "/projects/sagebrush.png",
    alt: "Sagebrush Wealth website",
    kicker: "Virtual asset management",
    title: "Sagebrush Wealth FZE",
    body: "Built and managed the site, SEO, and legal pages for this Dubai-based virtual asset management firm's Next.js waitlist site.",
    meta: "Private access — waitlist",
  },
];

const experience = [
  {
    org: "CapitalSage Holdings",
    body: "Corporate conglomerate website rebuilt in Next.js. Handled Git workflow issues (push rejections, remote divergence), a hydration bug from browser-extension DOM injection, and Vercel deployment troubleshooting.",
  },
  {
    org: "Regius Asset Management",
    body: "Built the Nigerian investment firm's website end to end. Designed a Mailchimp lifecycle flow with open-check and click-based qualification branching, and an Outlook-safe VML production email. Owns GA4/GTM tracking, including diagnosing a GTM trigger failing on an AJAX-based Next.js form.",
  },
  {
    org: "Kolomoni",
    body: "Nigerian fintech personal banking app. Built the website and connected API endpoints for the landing page, plus SEO and launch-countdown optimization.",
  },
  {
    org: "Tiki",
    body: "Cross-border payments platform. Built and maintained the website with country-based rerouting, SEO, a lifecycle event tracking framework, and an incentive strategy across activation, loyalty, and win-back.",
  },
  {
    org: "Sagebrush Wealth FZE",
    body: "Dubai-based virtual asset management firm. Built and managed the site, SEO, and legal pages (Terms & Conditions, Privacy Policy, Disclaimer) for a Next.js waitlist site.",
  },
  {
    org: "Johnvents Group",
    body: "FMCG company. Built and maintained the website, with SEO handled throughout.",
  },
];

const CONTACT_EMAIL = "kosyarnold@gmail.com";

function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  const inner = (
    <>
      <div className="lighten" style={{ aspectRatio: "16/10", overflow: "hidden" }}>
        <Image
          src={project.image}
          alt={project.alt}
          width={1200}
          height={750}
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
      </div>
      <div style={{ padding: "var(--space-4)" }}>
        <p className="card-kicker">{project.kicker}</p>
        <h3 className="card-title">{project.title}</h3>
        <p className="card-body">{project.body}</p>
        <p className="card-meta">{project.meta}</p>
      </div>
    </>
  );

  const className = "card elev-sm block overflow-hidden p-0";

  if (project.href) {
    return (
      <a href={project.href} target="_blank" rel="noopener" className={className}>
        {inner}
      </a>
    );
  }
  return <div className={className}>{inner}</div>;
}

export default function Home() {
  return (
    <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 32px" }}>
      <nav
        className="nav"
        style={{
          border: "none",
          padding: "var(--space-6) 0",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <span className="nav-brand" style={{ textTransform: "uppercase" }}>Kosiso Ngene</span>
        <div style={{ display: "flex", alignItems: "center", gap: "var(--space-6)" }}>
          <a href="#work" style={{ fontSize: 14, color: "var(--color-neutral-200)" }}>
            Work
          </a>
          <a href="#experience" style={{ fontSize: 14, color: "var(--color-neutral-200)" }}>
            Experience
          </a>
          <a href="#stack" style={{ fontSize: 14, color: "var(--color-neutral-200)" }}>
            Stack
          </a>
          <a href={`mailto:${CONTACT_EMAIL}`} className="btn btn-primary" style={{ padding: "8px 18px" }}>
            Get in touch
          </a>
        </div>
      </nav>

      <section style={{ padding: "96px 0 80px", maxWidth: 760 }}>
        <span className="tag tag-outline" style={{ marginBottom: "var(--space-4)", display: "inline-block" }}>
          Frontend Developer · Nigeria, UAE, UK, Canada
        </span>
        <h1 style={{ fontSize: 56, lineHeight: 1.08, margin: "0 0 24px", letterSpacing: "-0.01em" }}>
          Frontend builds with a growth marketer&rsquo;s instincts.
        </h1>
        <p style={{ fontSize: 19, lineHeight: 1.6, color: "var(--color-neutral-200)", margin: "0 0 36px", maxWidth: 640 }}>
          I work across web development, lifecycle marketing, and digital advertising in a freelance,
          multi-client capacity, building products where UX, trust, and conversion matter most: fintech,
          asset management, and consumer apps across Nigeria, the UAE, the UK, and Canada.
        </p>
        <div style={{ display: "flex", gap: "var(--space-4)" }}>
          <a href="#work" className="btn btn-primary">
            View projects
          </a>
          <a href={`mailto:${CONTACT_EMAIL}`} className="btn btn-secondary">
            Email me
          </a>
        </div>
      </section>

      <section id="stack" style={{ padding: "56px 0", borderTop: "1px solid var(--color-neutral-800)" }}>
        <h2 style={{ fontSize: 28, margin: "0 0 32px" }}>Tech stack</h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "var(--space-6)",
          }}
        >
          {stack.map((group) => (
            <div key={group.label}>
              <p
                style={{
                  fontSize: 13,
                  color: "var(--color-neutral-300)",
                  margin: "0 0 12px",
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                }}
              >
                {group.label}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {group.tags.map((tag) => (
                  <span key={tag} className={`tag tag-${group.variant}`}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="work" style={{ padding: "56px 0", borderTop: "1px solid var(--color-neutral-800)" }}>
        <h2 style={{ fontSize: 28, margin: "0 0 8px" }}>Selected projects</h2>
        <p style={{ color: "var(--color-neutral-300)", fontSize: 15, margin: "0 0 36px" }}>
          Live sites built and/or maintained end to end.
        </p>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "var(--space-6)",
            padding: "0 var(--space-4)",
          }}
        >
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </section>

      <section id="experience" style={{ padding: "56px 0 96px", borderTop: "1px solid var(--color-neutral-800)" }}>
        <h2 style={{ fontSize: 28, margin: "0 0 8px" }}>Experience</h2>
        <p style={{ color: "var(--color-neutral-300)", fontSize: 15, margin: "0 0 36px" }}>
          A wider view across clients — frontend build work alongside the marketing and tracking
          infrastructure behind it.
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          {experience.map((item) => (
            <div
              key={item.org}
              style={{
                display: "grid",
                gridTemplateColumns: "200px 1fr",
                gap: "var(--space-6)",
                padding: "var(--space-4) 0",
                borderBottom: "1px solid var(--color-neutral-800)",
              }}
            >
              <p style={{ margin: 0, color: "var(--color-neutral-300)", fontSize: 14 }}>{item.org}</p>
              <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: "var(--color-neutral-100)" }}>
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      <footer
        style={{
          padding: "56px 0 80px",
          borderTop: "1px solid var(--color-neutral-800)",
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 24,
        }}
      >
        <div>
          <h2 style={{ fontSize: 28, margin: "0 0 12px" }}>Let&rsquo;s work together.</h2>
          <p style={{ color: "var(--color-neutral-300)", fontSize: 15, margin: 0, maxWidth: 420 }}>
            Open to new freelance projects across web development, tracking, and lifecycle marketing.
          </p>
        </div>
        <a href={`mailto:${CONTACT_EMAIL}`} className="btn btn-primary">
          {CONTACT_EMAIL}
        </a>
      </footer>
    </div>
  );
}
