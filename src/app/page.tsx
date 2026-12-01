import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { Tools } from "@/components/sections/Tools";

export default function Home() {
  return (
    <>
      {/* Link escondido que aparece ao navegar com Tab: pula direto pro conteúdo */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-background focus:px-4 focus:py-2 focus:font-mono"
      >
        Skip to content
      </a>

      <Header />

      <main id="main">
        <Hero />
        <Tools />
        <SelectedWork />
        <About />
        <Experience />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
