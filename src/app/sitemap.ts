import type { MetadataRoute } from "next";

// Required for `output: "export"` (static site) — generate at build time.
export const dynamic = "force-static";

// TODO: set to the live domain once chosen.
const baseUrl = "https://example.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/about", "/services", "/contact"];
  const lastModified = new Date();

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
