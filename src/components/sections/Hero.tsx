export function Hero() {
  return (
    <section id="hero" aria-labelledby="hero-title" className="bg-primary-200 py-section">
      <div className="mx-auto max-w-content px-gutter">
        {/* Only <h1> on the page; other sections use <h2> */}
        <h1 id="hero-title">Hero</h1>
        {/* TODO: intro, subtitle, CTA */}
      </div>
    </section>
  );
}
