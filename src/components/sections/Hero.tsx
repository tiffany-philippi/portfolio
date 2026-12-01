export function Hero() {
  return (
    <section id="hero" aria-labelledby="hero-title" className="bg-hero py-section">
      <div className="mx-auto max-w-content px-gutter">
        {/* O hero tem o único <h1> da página; as outras seções usam <h2> */}
        <h1 id="hero-title">Hero</h1>
        {/* TODO: apresentação, subtítulo (font-mono), CTA */}
      </div>
    </section>
  );
}
