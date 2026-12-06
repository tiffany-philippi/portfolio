import Image from "next/image";
import { SectionTitle } from "@/components/ui/SectionTitle";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="py-section">
      <div className="mx-auto grid max-w-content items-start gap-12 px-gutter md:grid-cols-[220px_minmax(0,1fr)]">
        <Image
          src="/images/tiffany.jpeg"
          alt="Tiffany smiling, wearing a light blue shirt"
          width={440}
          height={440}
          className="aspect-square w-44 rounded-full object-cover md:w-full mx-auto md:mx-0"
        />

        <div>
          <SectionTitle id="about-title">About me</SectionTitle>
          <div className="mt-6 max-w-prose space-y-4 text-text">
            <p>I&apos;m Tiffany, a frontend engineer from Brazil, living in New Jersey.</p>
            <p>
              I started coding in 2019 as an intern. I could build things that, until then,
              I had only been a user of, and it felt like magic from the very first second.
              Years later, it still kind of does. Since then I&apos;ve worked on B2B platforms,
              lab software and mobile apps, mostly with Angular and TypeScript.
            </p>
            <p>
              I like to design screens in Figma before I code them, because it helps me find
              problems early and keep things simple. Most of what I know I learned by building,
              and that&apos;s how I&apos;m learning React now.
            </p>
            <p>
              Portuguese is my first language and I&apos;m fluent in English. I studied Systems
              Analysis and Development at SENAI in Florianópolis.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}