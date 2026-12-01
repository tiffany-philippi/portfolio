/**
 * Variáveis de ambiente do Sanity, lidas num lugar só.
 *
 * O prefixo NEXT_PUBLIC_ é necessário porque o Studio roda no navegador:
 * só variáveis com esse prefixo são enviadas para o lado do cliente.
 * (projectId e dataset não são segredos, então tudo bem expô-los.)
 */
export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2025-11-01";

export const dataset = assertValue(
  process.env.NEXT_PUBLIC_SANITY_DATASET,
  "Faltou a variável NEXT_PUBLIC_SANITY_DATASET no .env.local",
);

export const projectId = assertValue(
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  "Faltou a variável NEXT_PUBLIC_SANITY_PROJECT_ID no .env.local",
);

function assertValue<T>(value: T | undefined, errorMessage: string): T {
  if (!value) throw new Error(errorMessage);
  return value;
}
