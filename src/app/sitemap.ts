import type { MetadataRoute } from "next";
import { FONT_REGISTRY } from "@/lib/fonts/registry";
import { getSiteUrl } from "@/lib/seo";

const STATIC_ROUTES = [
  "",
  "/generator",
  "/fonts",
  "/bio-styler",
  "/username-generator",
  "/symbols",
  "/font-pairing",
  "/favorites",
  "/about",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));

  const fontEntries: MetadataRoute.Sitemap = FONT_REGISTRY.map((font) => ({
    url: `${baseUrl}/fonts/${font.id}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticEntries, ...fontEntries];
}
