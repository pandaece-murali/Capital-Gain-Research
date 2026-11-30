import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://join.capitalgainsresearch.com";
  const lastModified = new Date();

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/telugu-stock-market-learning`,
      lastModified,
      changeFrequency: "daily",
      priority: 0.9,
    },
  ];
}
