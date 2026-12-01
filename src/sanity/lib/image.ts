import { createImageUrlBuilder } from "@sanity/image-url";
import { dataset, projectId } from "../env";
import type { SanityImage } from "../types";

const builder = createImageUrlBuilder({ projectId, dataset });

// Gera a URL de uma imagem do Sanity, ex.: urlFor(project.coverImage).width(800).url()
export function urlFor(source: SanityImage) {
  return builder.image(source);
}
