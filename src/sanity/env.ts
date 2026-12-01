// NEXT_PUBLIC_ is required because the Studio runs in the browser (these values are not secrets).
export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2025-11-01";

export const dataset = assertValue(
  process.env.NEXT_PUBLIC_SANITY_DATASET,
  "Missing NEXT_PUBLIC_SANITY_DATASET in .env.local",
);

export const projectId = assertValue(
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  "Missing NEXT_PUBLIC_SANITY_PROJECT_ID in .env.local",
);

function assertValue<T>(value: T | undefined, errorMessage: string): T {
  if (!value) throw new Error(errorMessage);
  return value;
}
