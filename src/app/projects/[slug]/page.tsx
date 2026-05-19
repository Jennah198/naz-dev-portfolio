import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectBySlug, projects } from "@/data/projects";

type ProjectPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} | Case Study`,
    description: project.shortDescription,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
      <article className="w-full space-y-10">
        <header className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            Project Case Study
          </p>
          <h1>{project.title}</h1>
          <p className="text-base leading-8 text-muted sm:text-lg">
            {project.shortDescription}
          </p>
        </header>

        <section className="space-y-3">
          <h2 className="text-2xl">Problem Statement</h2>
          <p className="text-base leading-8 text-text">{project.problemStatement}</p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl">Role Breakdown (PM + Dev)</h2>
          <p className="text-base leading-8 text-text">{project.roleBreakdown}</p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl">Execution Strategy</h2>
          <ul className="space-y-2">
            {project.executionStrategy.map((step) => (
              <li key={step} className="flex gap-3 text-base leading-8 text-text">
                <span className="mt-3 h-1.5 w-1.5 rounded-full bg-primary" />
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl">Tech Stack</h2>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-white/10 bg-white/[0.03] px-3 py-1 text-sm text-muted"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl">Outcome</h2>
          <p className="text-base leading-8 text-text">{project.outcome}</p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl">Links</h2>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={project.links.github}
              className="inline-flex h-10 items-center justify-center rounded-md border border-white/15 px-4 text-sm font-semibold text-text transition-colors hover:border-primary hover:text-primary"
            >
              GitHub
            </a>
            <a
              href={project.links.demo}
              className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 text-sm font-semibold text-white transition-colors hover:bg-indigo-500"
            >
              Demo
            </a>
          </div>
        </section>

        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex text-sm font-semibold text-primary transition-colors hover:text-indigo-400"
          >
            ← Back to Home
          </Link>
        </div>
      </article>
    </main>
  );
}
