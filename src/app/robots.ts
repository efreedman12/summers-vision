import type { MetadataRoute } from "next";

// Required for `output: "export"` (static site) — generate at build time.
export const dynamic = "force-static";

// TODO: set to the live domain once chosen.
const baseUrl = "https://example.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
