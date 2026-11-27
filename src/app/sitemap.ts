import type { MetadataRoute } from "next";
import { config } from "@/lib/config";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: config.url,
      changeFrequency: "monthly",
      priority: 1
    }
  ];
}
