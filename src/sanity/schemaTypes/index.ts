import type { SchemaTypeDefinition } from "sanity";
import { projectType } from "./project";

// Todo schema novo precisa ser registrado nesta lista
export const schema: { types: SchemaTypeDefinition[] } = {
  types: [projectType],
};
