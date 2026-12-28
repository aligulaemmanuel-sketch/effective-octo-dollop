import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://emmanuel-asuva-portfolio.onrender.com";
  return [
    "/",
    "/about",
    "/services",
    "/projects",
    "/projects/maliwise",
    "/projects/resq",
    "/pricing",
    "/contact",
    "/cv",
    "/blog",
    "/gallery",
    "/lab",
  ].map((path) => ({
    url: new URL(path, baseUrl).toString(),
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.8,
  }));
}
