/**
 * Rota do Sanity Studio embutido.
 *
 * [[...tool]] é uma rota "catch-all opcional": atende /studio e qualquer
 * subcaminho (/studio/structure/project, etc.), que o Studio usa para navegar.
 */
import { NextStudio } from "next-sanity/studio";
import config from "../../../../sanity.config";

// metadata e viewport recomendados pelo next-sanity (ex.: noindex pro Google não indexar o Studio)
export { metadata, viewport } from "next-sanity/studio";

export default function StudioPage() {
  return <NextStudio config={config} />;
}
