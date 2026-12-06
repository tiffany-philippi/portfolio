import { cacheLife, cacheTag } from "next/cache";
import { defineQuery } from "next-sanity";
import type { Project } from "../types";
import { client } from "./client";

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
    reason,
    order
  }
`);

// Cached for hours; invalidate on demand with revalidateTag("projects")
export async function getProjects(): Promise<Project[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("projects");

  return client.fetch<Project[]>(PROJECTS_QUERY);
}
