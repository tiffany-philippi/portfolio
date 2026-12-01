import type { PortableTextBlock } from "next-sanity";

export type ProjectStatus = "live" | "in-progress" | "in-design";

export type SanityImage = {
  asset?: { _ref: string; _type: "reference" };
  hotspot?: { x: number; y: number; height: number; width: number };
  alt?: string;
};

// Formato de um projeto como ele chega da consulta GROQ em queries.ts
export type Project = {
  _id: string;
  title: string;
  slug: string;
  status: ProjectStatus;
  shortDescription?: string;
  stack?: string[];
  coverImage?: SanityImage;
  liveUrl?: string;
  githubUrl?: string;
  caseStudy?: PortableTextBlock[];
  order?: number;
};
