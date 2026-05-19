const navItems = ['Home', 'About', 'Skills', 'Projects', 'Contact']

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#" className="text-2xl font-semibold tracking-wide text-text">
          Naz<span className="bold ">Dev</span>
        </a>

        <nav aria-label="Primary navigation">
          <ul className="flex text-2xl items-center gap-5 sm:gap-12">
            {navItems.map((item) => (
              <li key={item}>
                <a
                  href="#"
                  className="text-sm font-medium text-muted transition-colors hover:text-primary"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
