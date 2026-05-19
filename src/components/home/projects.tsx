import Link from "next/link";
import { projects } from "@/data/projects";

export function Projects() {
  return (
    <section aria-label="Projects" className="w-full py-14 sm:py-16 lg:py-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              Selected Work
            </p>
            <h2>Projects</h2>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.title}
              className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-all duration-200 ease-out hover:-translate-y-1 hover:border-white/20"
            >
              <div className="mb-5 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                  {project.roleLabel}
                </p>
                <h3 className="text-xl font-bold">{project.title}</h3>
                <p className="text-sm leading-7 text-muted">
                  {project.shortDescription}
                </p>
              </div>

              <div className="mb-6 mt-auto rounded-lg border border-white/10 bg-black/20 px-3 py-2 text-xs text-muted">
                Tech stack placeholder
              </div>

              <Link
                href={`/projects/${project.slug}`}
                className="inline-flex h-10 items-center justify-center rounded-md border border-white/15 px-4 text-sm font-semibold text-text transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-primary hover:text-primary"
              >
                View Case Study
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
