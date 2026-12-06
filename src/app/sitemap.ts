import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/products",
    "/products/truvideo-demo",
    "/products/nckit-demo",
    "/products/greatgoga",
    "/products/bhagavad-gita",
    "/sdks",
    "/contact",
  ];

  return routes.map((route) => ({
    url: route || "/",
    lastModified: new Date("2026-12-06"),
    changeFrequency: "monthly",
    priority: route === "" ? 1.0 : route.startsWith("/products") ? 0.85 : 0.7,
  }));
}
