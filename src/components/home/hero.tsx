const ctaItems = [
  { label: "View Work", href: "#", primary: true },
  { label: "Contact Me", href: "#", primary: false },
];

export function Hero() {
  return (
    <section className="grid w-full gap-10 py-12 md:grid-cols-2 md:items-center md:py-16 lg:py-20">
      <div className="space-y-7">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
          Nezira Worku
        </p>

        <div className="space-y-4">
          <h1 className="max-w-xl">
            I Build and Manage Software Systems That Actually Ship.
          </h1>
          <p className="max-w-lg text-base text-muted sm:text-lg">
            Frontend Developer &amp; Technical Project Manager delivering
            scalable products.
          </p>
        </div>

        <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
          {ctaItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`inline-flex h-11 items-center justify-center rounded-md px-6 text-sm font-semibold transition-all duration-200 ease-out hover:-translate-y-0.5 ${
                item.primary
                  ? "bg-primary text-white shadow-[0_8px_24px_rgba(99,102,241,0.25)] hover:bg-indigo-500"
                  : "border border-white/20 bg-transparent text-text hover:border-primary hover:text-primary"
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>

      <div className="group relative">
        <div className="pointer-events-none absolute -inset-4 rounded-3xl bg-primary/20 blur-3xl" />
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#111827] p-4 shadow-2xl transition-transform duration-300 ease-out group-hover:-translate-y-1">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
            </div>
            <span className="text-xs text-muted">UI Mockup</span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="h-20 rounded-lg bg-white/5" />
            <div className="h-20 rounded-lg bg-white/10" />
            <div className="h-24 rounded-lg bg-primary/20 sm:col-span-2" />
            <div className="h-16 rounded-lg bg-white/5" />
            <div className="h-16 rounded-lg bg-white/10" />
          </div>
        </div>
      </div>
    </section>
  );
}
