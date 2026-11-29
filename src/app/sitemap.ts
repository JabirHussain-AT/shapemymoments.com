import { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/utils";
import { connectDB } from "@/lib/mongodb";
import { Photographer } from "@/models";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl("/"),
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: absoluteUrl("/photographers"),
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/creatives"),
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/packages"),
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/plan-event"),
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/store"),
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.7,
    },
    {
      url: absoluteUrl("/rentals"),
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: absoluteUrl("/about"),
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: absoluteUrl("/contact"),
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: absoluteUrl("/careers"),
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: absoluteUrl("/privacy"),
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.2,
    },
    {
      url: absoluteUrl("/terms"),
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.2,
    },
    {
      url: absoluteUrl("/refund"),
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.2,
    },
  ];

  let dynamicPages: MetadataRoute.Sitemap = [];
  try {
    await connectDB();
    const creatives = await Photographer.find({ status: "APPROVED" }, { slug: 1, updatedAt: 1 }).lean();
    dynamicPages = creatives.flatMap((c: Record<string, unknown>) => {
      const slug = String(c.slug || "");
      const mod = c.updatedAt ? new Date(c.updatedAt as string) : new Date();
      if (!slug) return [];
      return [
        {
          url: absoluteUrl(`/photographers/${slug}`),
          lastModified: mod,
          changeFrequency: "weekly" as const,
          priority: 0.7,
        },
        {
          url: absoluteUrl(`/creatives/${slug}`),
          lastModified: mod,
          changeFrequency: "weekly" as const,
          priority: 0.7,
        },
      ];
    });
  } catch {
    // DB unavailable during build — static pages still served
  }

  return [...staticPages, ...dynamicPages];
}
