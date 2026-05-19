const trustItems = [
  "Managed 6+ technical teams",
  "Delivered multiple software projects",
  "Frontend Developer (React)",
  "Technical Project Management",
];

export function TrustBar() {
  return (
    <section
      aria-label="Professional highlights"
      className="w-full border-y border-white/10 bg-white/[0.02]"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-4 py-5 sm:px-6 lg:px-8">
        {trustItems.map((item) => (
          <p
            key={item}
            className="text-center text-sm font-medium text-muted transition-colors duration-200 hover:text-text md:text-left"
          >
            {item}
          </p>
        ))}
      </div>
    </section>
  );
}
