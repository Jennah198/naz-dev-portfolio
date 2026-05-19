const contactLinks = [
  {
    label: "Email",
    value: "neziraworku198@gmail.com",
    href: "mailto:neziraworku198@gmail.com",
  },
  {
    label: "GitHub",
    value: "Jennah198",
    href: "https://github.com/Jennah198",
  },
  {
    label: "LinkedIn",
    value: "www.linkedin.com/in/nezira-worku-ali",
    href: "https://www.linkedin.com/in/nezira-worku-ali",
  },
  {
    label: "Telegram",
    value: "https://t.me/codeandthought",
    href: "https://t.me/codeandthought",
  },
];

export function Contact() {
  return (
    <section aria-label="Contact" className="w-full py-14 sm:py-16 lg:py-20">
      <div className="mx-auto grid w-full max-w-6xl gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-all duration-200 ease-out hover:border-white/20 sm:p-8">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            Contact
          </p>
          <h2 className="mb-6">Let&apos;s Connect</h2>

          <div className="space-y-3">
            {contactLinks.map((link) => (
              <p key={link.label} className="text-sm text-muted sm:text-base">
                <span className="mr-2 text-text">{link.label}:</span>
                <a
                  href={link.href}
                  target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={
                    link.href.startsWith("mailto:")
                      ? undefined
                      : "noopener noreferrer"
                  }
                  className="break-all text-primary transition-colors duration-200 hover:text-indigo-400"
                >
                  {link.value}
                </a>
              </p>
            ))}
          </div>
        </div>

        <form className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-all duration-200 ease-out hover:border-white/20 sm:p-8">
          <h3 className="mb-6 text-2xl">Send a Message</h3>

          <div className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm font-medium text-text">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Your name"
                className="h-11 w-full rounded-md border border-white/10 bg-black/20 px-3 text-sm text-text placeholder:text-muted transition-colors duration-200 focus:border-primary focus:outline-none"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium text-text">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                className="h-11 w-full rounded-md border border-white/10 bg-black/20 px-3 text-sm text-text placeholder:text-muted transition-colors duration-200 focus:border-primary focus:outline-none"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-medium text-text">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                placeholder="Write your message..."
                rows={5}
                className="w-full rounded-md border border-white/10 bg-black/20 px-3 py-2 text-sm text-text placeholder:text-muted transition-colors duration-200 focus:border-primary focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="inline-flex h-11 items-center justify-center rounded-md bg-primary px-5 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(99,102,241,0.25)] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-indigo-500"
            >
              Send Message
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
