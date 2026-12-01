const navItems = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  return (
    <header className="mx-auto flex max-w-content items-center justify-between px-gutter py-6">
      <a href="#" className="font-mono text-primary">
        {/* TODO: seu nome/logo */}
        Portfolio
      </a>

      <nav aria-label="Main">
        <ul className="flex gap-6 font-mono text-sm">
          {navItems.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="hover:text-primary">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
