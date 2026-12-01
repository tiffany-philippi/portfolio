// Optional catch-all: serves /studio and all its sub-routes
import { NextStudio } from "next-sanity/studio";
import config from "../../../../sanity.config";

// Includes noindex so search engines skip the Studio
export { metadata, viewport } from "next-sanity/studio";

export default function StudioPage() {
  return <NextStudio config={config} />;
}
