import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://emmanuel-asuva-portfolio.onrender.com";
  return ["", "/about", "/services", "/projects", "/projects/maliwise", "/projects/resq", "/pricing", "/contact", "/cv", "/blog", "/lab"].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.8
  }));
}
