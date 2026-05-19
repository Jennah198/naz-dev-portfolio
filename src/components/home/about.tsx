export function About() {
  return (
    <section aria-label="About" className="w-full py-14 sm:py-16 lg:py-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-all duration-200 ease-out hover:border-white/20 sm:p-8 lg:p-10">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            About
          </p>
          <h2 className="mb-4">Who I Am</h2>
          <p className="max-w-3xl text-base leading-8 text-muted sm:text-lg">
            I&apos;m a software engineering student focused on building and
            managing real-world systems. I combine technical development with
            structured execution to ensure projects don&apos;t just start&mdash;but
            finish.
          </p>
        </div>
      </div>
    </section>
  );
}
