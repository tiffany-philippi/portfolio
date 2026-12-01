import { cacheLife, cacheTag } from "next/cache";
import { defineQuery } from "next-sanity";
import type { Project } from "../types";
import { client } from "./client";

// GROQ é a linguagem de consulta do Sanity.
// Lê-se: "todos os documentos do tipo project, ordenados por order, trazendo estes campos"
export const PROJECTS_QUERY = defineQuery(`
  *[_type == "project"] | order(order asc, _createdAt desc) {
    _id,
    title,
    "slug": slug.current,
    status,
    shortDescription,
    stack,
    coverImage,
    liveUrl,
    githubUrl,
    caseStudy,
    order
  }
`);

/**
 * Busca todos os projetos.
 * "use cache" guarda o resultado no cache do Next.js (Cache Components),
 * então a página não consulta o Sanity a cada visita.
 */
export async function getProjects(): Promise<Project[]> {
  "use cache";
  cacheLife("hours"); // revalida o cache em algumas horas
  cacheTag("projects"); // permite invalidar sob demanda depois com revalidateTag("projects")

  return client.fetch<Project[]>(PROJECTS_QUERY);
}
