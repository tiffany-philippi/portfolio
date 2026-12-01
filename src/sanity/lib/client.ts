import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId } from "../env";

// Client: o objeto que conversa com a API do Sanity
export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  // useCdn: true usa a CDN do Sanity (mais rápido, conteúdo pode levar alguns segundos pra atualizar)
  useCdn: true,
});
