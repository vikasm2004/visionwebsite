import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://visionventures.in";
  const routes = [
    "/", "/about", "/projects/raj-nidhi-layout",
    "/master-plan", "/amenities", "/location",
    "/gallery", "/contact", "/book-visit",
  ];
  return routes.map((r) => ({
    url: `${base}${r}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: r === "/" ? 1 : 0.8,
  }));
}
