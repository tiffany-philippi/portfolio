import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/sections/Hero";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { Experience } from "@/components/sections/Experience";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Header />

      <main id="main">
        <Hero />
        <SelectedWork />
        <Experience />
        <About />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
