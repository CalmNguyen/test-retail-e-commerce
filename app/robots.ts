import { MetadataRoute } from "next";

export const dynamic = "force-static"; // 👈 Thêm dòng này

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/"],
        disallow: ["/api/", "/admin/", "/vi/store/, /favicon.ico"], // chặn crawler index phần admin hoặc API
      },
    ],
    sitemap: "https://ttsforfree.com/sitemap.xml",
  };
}
