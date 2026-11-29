import { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/utils";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/admin/",
          "/dashboard/",
          "/photographer/dashboard/",
          "/creative/dashboard/",
          "/api/",
          "/login",
          "/register",
          "/creatives/login",
          "/creatives/register",
          "/plan-event/success",
        ],
      },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
    host: absoluteUrl("/"),
  };
}
