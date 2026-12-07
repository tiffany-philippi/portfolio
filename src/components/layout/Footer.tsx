import { version } from "../../../package.json";

export function Footer() {
  return (
    <footer className="text-center mx-auto max-w-content px-gutter py-10 font-mono text-sm text-text-muted">
      Designed in Figma, built with Next.js · 2026 ·{" "}
      <a
        href="https://github.com/tiffany-philippi/portfolio/releases"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-primary-500"
      >
        v{version}
      </a>
    </footer>
  );
}
