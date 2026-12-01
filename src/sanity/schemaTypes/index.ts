import type { SchemaTypeDefinition } from "sanity";
import { projectType } from "./project";

// Register new schemas here
export const schema: { types: SchemaTypeDefinition[] } = {
  types: [projectType],
};
