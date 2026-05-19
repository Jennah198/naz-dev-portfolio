const steps = ["Planning", "Structuring", "Execution", "Delivery"];
const tools = ["GitHub", "Notion/Jira", "Figma"];

export function ExecutionFramework() {
  return (
    <section aria-label="Execution framework" className="w-full py-14 sm:py-16 lg:py-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8 lg:p-10">
          <div className="mb-8 space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              Process
            </p>
            <h2>How I Deliver Projects</h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <article
                key={step}
                className="rounded-xl border border-white/10 bg-black/20 p-4 transition-all duration-200 ease-out hover:-translate-y-1 hover:border-white/20"
              >
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                  Step {index + 1}
                </p>
                <h3 className="text-lg font-bold">{step}</h3>
              </article>
            ))}
          </div>

          <div className="mt-8 border-t border-white/10 pt-6">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
              Tools
            </p>
            <div className="flex flex-wrap gap-2.5">
              {tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-md border border-white/10 bg-white/[0.03] px-3 py-1.5 text-sm text-text transition-colors duration-200 hover:border-primary/70 hover:text-primary"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
