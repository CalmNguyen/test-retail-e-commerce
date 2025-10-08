// app/sitemap.ts
import { MetadataRoute } from "next";
import { BASE_URL } from "@/app/lib/api";
import { secureAxiosRequestServer } from "@/app/utils/secureAxiosRequest.server";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Lấy danh sách blog từ API
  const response = await secureAxiosRequestServer(`${BASE_URL}/api/blogs/getlist`);
  const blogs = response.data?.Data || [];

  const blogUrls = blogs.map((blog: any) => ({
    url: `https://ttsforfree.com/blogs/${blog.Slug}`,
    lastModified: new Date(blog.UpdatedDate || blog.CreatedDate || Date.now()),
  }));

  return [
    {
      url: "https://ttsforfree.com",
      lastModified: new Date(),
    },
    ...blogUrls,
  ];
}