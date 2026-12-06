import Image from "next/image";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="bg-linear-to-b from-primary-200 to-white py-section"
    >
      <div className="mx-auto grid items-center gap-12 max-w-content px-gutter md:grid-cols-2">
        <div>
          <h1
            id="hero-title"
            className="mt-2 font-sans text-4xl text-balance text-primary-900 md:text-5xl lg:text-6xl"
          >
            I build the kind of apps I used to only click on.
          </h1>
          <p className="mt-6 font-mono text-pretty text-text">
            Tiffany Philippi, frontend engineer, from the first sketch to production.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="#work" variant="primary">See my work</Button>
            <Button href="#contact" variant="outline" >Get in touch</Button>
          </div>
        </div>

        <div className="mx-auto w-full max-w-md">
          <Image
            src="/images/hero.png"
            alt="Illustration of interface components like a chart card, toggle, calendar and progress ring, connected like a constellation with small stars."
            width={1254}
            height={1254}
            sizes="(min-width: 768px) 40vw, 90vw"
            className="h-auto w-full"
            priority
          />
        </div>
      </div>
    </section>
  );
}