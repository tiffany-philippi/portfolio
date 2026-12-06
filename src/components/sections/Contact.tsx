import { SquareArrowOutUpRight } from "lucide-react";
import { SectionTitle } from "@/components/ui/SectionTitle";

const links = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/tiffany-o-philippi/" },
  { label: "GitHub", href: "https://github.com/tiffany-philippi" },
];

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="py-section">
      <div className="mx-auto max-w-content px-gutter">
        <div className="rounded-3xl bg-primary-900 px-8 py-12 md:px-14 md:py-16">
          <SectionTitle id="contact-title" className="text-white">
            Got an app you wish existed?
          </SectionTitle>

          <ul className="mt-8 flex flex-wrap gap-x-10 gap-y-4 font-mono text-white">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 underline-offset-4 hover:underline"
                >
                  {link.label}
                  <SquareArrowOutUpRight className="size-4" aria-hidden="true" />
                </a>
              </li>
            ))}
            <li>
              <a
                href="mailto:tiffanyphilippi@hotmail.com"
                className="underline-offset-4 hover:underline whitespace-nowrap text-sm md:text-base"
              >
                tiffanyphilippi@hotmail.com
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}