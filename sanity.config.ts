"use client";

/**
 * Configuração do Sanity Studio, montado na rota /studio
 * (veja src/app/studio/[[...tool]]/page.tsx).
 */
import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { apiVersion, dataset, projectId } from "./src/sanity/env";
import { schema } from "./src/sanity/schemaTypes";

export default defineConfig({
  basePath: "/studio",
  projectId,
  dataset,
  schema,
  plugins: [
    structureTool(), // a interface de edição de conteúdo
    visionTool({ defaultApiVersion: apiVersion }), // aba para testar consultas GROQ
  ],
});
