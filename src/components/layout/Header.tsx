import Link from "next/link";

const navItems = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <Link href="/" className="font-mono font-semibold tracking-wide text-primary-900">
          TIFFANY PHILIPPI
        </Link>

        <nav aria-label="Main" className="hidden sm:block">
          <ul className="flex gap-6 font-mono md:gap-16">
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="text-base uppercase text-primary-900 transition-colors hover:text-primary-500">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
