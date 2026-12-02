import { projects } from "@/data/content";
import { notFound } from "next/navigation";
import Link from "next/link";
import FadeIn from "@/components/FadeIn";
import ProjectCarousel from "@/components/ProjectCarousel";
import Blobs from "@/components/Blobs";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) notFound();

  const images = project.images ?? (project.image ? [project.image] : []);

  return (
    <div className="relative min-h-screen pt-28 pb-16 px-8 md:px-20 overflow-hidden">
      <Blobs />

      {/* Back link */}
      <FadeIn>
        <Link href="/projects" className="inline-flex items-center gap-2 text-sm font-body text-ink-muted hover:text-rose transition-colors group mb-10 block">
          <span className="group-hover:-translate-x-1 transition-transform inline-block">←</span> All projects
        </Link>
      </FadeIn>

      {/* Two-column layout: text left, carousel right */}
      <div className="flex flex-col md:flex-row gap-12 md:gap-16 items-start">

        {/* Left — text content */}
        <div className="flex-1 min-w-0">
          <FadeIn delay={0.1}>
            <div className="flex flex-wrap items-center gap-3 mb-5">
              <span className="font-mono text-xs text-ink-muted/50 tracking-widest">{project.year}</span>
              {project.featured && (
                <span className="px-3 py-1 rounded-full bg-rose text-cream text-xs font-mono">✦ Featured</span>
              )}
            </div>
            <h1 className="font-display text-5xl md:text-6xl font-light text-ink leading-[1.05] mb-4">
              {project.title}
            </h1>
            <p className="font-body text-xl text-rose mb-8">{project.tagline}</p>
            <div className="flex flex-wrap gap-2 mb-10">
              {project.tags.map((tag) => (
                <span key={tag} className="px-3 py-1 rounded-full bg-cream-warm border border-rose-light/40 text-sm font-body text-ink-muted">
                  {tag}
                </span>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.18}>
            <div className="w-12 h-px bg-rose/40 mb-10" />
          </FadeIn>

          {project.highlight && (
            <FadeIn delay={0.19}>
              <div className="pr-callout mb-10">
                <div className="pr-icon" aria-hidden="true">
                  <svg viewBox="0 0 16 16" width="22" height="22" fill="currentColor"><path d="M5 3.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm0 2.122a2.25 2.25 0 1 0-1.5 0v5.256a2.251 2.251 0 1 0 1.5 0Zm-.75 7.378a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5Zm8-1.5a2.25 2.25 0 1 0 1.5 0V7A2.5 2.5 0 0 0 11.25 4.5h-1.69l.97-.97a.75.75 0 0 0-1.06-1.06L7.22 4.72a.75.75 0 0 0 0 1.06l2.25 2.25a.75.75 0 1 0 1.06-1.06L9.56 6h1.69a1 1 0 0 1 1 1Zm.75 2.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"/></svg>
                </div>
                <div>
                  <p className="pr-label">{project.highlight.label}</p>
                  <p className="pr-text">{project.highlight.text}</p>
                  {project.highlight.url && (
                    <a href={project.highlight.url} target="_blank" rel="noopener noreferrer" className="pr-link">See the patch →</a>
                  )}
                </div>
              </div>
            </FadeIn>
          )}

          {project.links && project.links.length > 0 && (
            <FadeIn delay={0.2}>
              <p className="font-mono text-xs text-rose tracking-widest mb-4">VIEW PROJECT</p>
              <div className="flex flex-wrap gap-3 mb-10">
                {project.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-rose text-rose font-body text-sm hover:bg-rose hover:text-cream transition-all"
                  >
                    {link.label} →
                  </a>
                ))}
              </div>
            </FadeIn>
          )}

          <FadeIn delay={0.25}>
            <p className="font-body text-ink leading-loose text-base whitespace-pre-line">
              {project.description}
            </p>
          </FadeIn>

        </div>

        {/* Right — carousel and result */}
        {(images.length > 0 || project.outcome) && (
          <div className={`w-full shrink-0 md:sticky md:top-28 ${["spotify-hues", "sparktrace", "turnsight", "altwise", "hostilehost", "flight-of-passage"].includes(project.slug) ? "md:w-[460px] lg:w-[600px]" : "md:w-[380px] lg:w-[440px]"}`}>
            {images.length > 0 && (
              <FadeIn delay={0.15}>
                <ProjectCarousel images={images} color={project.color} title={project.title} />
              </FadeIn>
            )}
            {project.outcome && (
              <FadeIn delay={0.25}>
                <div className="p-6 rounded-3xl bg-rose-light/30 border border-rose-light/50 mt-6">
                  <p className="font-mono text-xs text-rose tracking-widest mb-3">{project.outcomeLabel ?? "OUTCOME"}</p>
                  {project.outcomeLabel === "AWARDS" ? (
                    <ul className="space-y-1">
                      {project.outcome!.split("\n").map((item) => (
                        <li key={item} className="font-body text-ink flex items-start gap-2">
                          <span className="text-rose mt-1 shrink-0">✦</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="font-body text-ink leading-relaxed">{project.outcome}</p>
                  )}
                </div>
              </FadeIn>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
