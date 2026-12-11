import type { MetadataRoute } from "next";
import { services } from "@/config/services";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/services", "/contact", "/work", "/influencers", "/terms-and-conditions", "/privacy-policy", ...services.map((service) => `/services/${service.slug}`)];
  return pages.map((path) => ({
    url: `${siteConfig.url}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : path === "/work" ? 0.9 : 0.7,
  }));
}
