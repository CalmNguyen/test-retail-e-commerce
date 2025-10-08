// app/robots.ts
import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/"],
        disallow: ["/api/", "/admin/"], // chặn crawler index phần admin hoặc API
      },
    ],
    sitemap: "https://ttsforfree.com/sitemap.xml",
  };
}
