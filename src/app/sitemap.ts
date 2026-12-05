import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/config/siteConfig";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/$/, "");
  const lastModified = new Date();

  const routes = [
    { path: "", priority: 1.0 },
    { path: "/tentang-kami", priority: 0.9 },
    { path: "/lini-bisnis", priority: 0.9 },
    { path: "/produk", priority: 0.9 },
    { path: "/kredibilitas", priority: 0.8 },
    { path: "/csr", priority: 0.7 },
    { path: "/hubungi-kami", priority: 0.8 },
    { path: "/company-profile", priority: 0.7 },
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route.path || "/"}`,
    lastModified,
    changeFrequency: "monthly",
    priority: route.priority,
  }));
}
