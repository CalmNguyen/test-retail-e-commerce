import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://ttsforfree.com/sitemap-en.xml",
      lastModified: new Date(),
    },
    {
      url: "https://ttsforfree.com/sitemap-vi.xml",
      lastModified: new Date(),
    },
  ];
}