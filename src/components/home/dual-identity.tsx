const projectManagerSkills = [
  "Agile workflows",
  "Sprint planning",
  "Team coordination",
  "Task assignment",
  "Progress tracking",
];

const developerSkills = [
  "React development",
  "API integration",
  "Responsive UI",
  "Clean code practices",
];

type IdentityCardProps = {
  title: string;
  subtitle: string;
  items: string[];
};

function IdentityCard({ title, subtitle, items }: IdentityCardProps) {
  return (
    <article className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-all duration-200 ease-out hover:-translate-y-1 hover:border-white/20 sm:p-8">
      <div className="mb-6 space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
          {subtitle}
        </p>
        <h2 className="text-2xl font-bold sm:text-3xl">{title}</h2>
      </div>

      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item} className="flex items-center gap-3 text-sm text-text sm:text-base">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            {item}
          </li>
        ))}
      </ul>
    </article>
  );
}

export function DualIdentity() {
  return (
    <section aria-label="Dual professional identity" className="w-full py-14 sm:py-16 lg:py-20">
      <div className="mx-auto grid w-full max-w-6xl gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-8">
        <IdentityCard
          title="Project Manager"
          subtitle="Leadership"
          items={projectManagerSkills}
        />
        <IdentityCard
          title="Developer"
          subtitle="Execution"
          items={developerSkills}
        />
      </div>
    </section>
  );
}
