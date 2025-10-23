import { MetadataRoute } from "next";
import { BASE_URL } from "@/app/lib/api";
import { secureAxiosRequestServer } from "@/app/utils/secureAxiosRequest.server";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Lấy danh sách blog từ API
  const response = await secureAxiosRequestServer(`${BASE_URL}/api/store/getlist`);
  const blogs = response.data?.Data || [];

  const blogUrls = blogs.map((blog: any) => ({
    url: `https://ttsforfree.com/vi/store/${blog.Slug}`,
    lastModified: new Date(blog.UpdatedDate || blog.CreatedDate || Date.now()),
  }));

  return [
    {
      url: "https://ttsforfree.com/vi/store",
      lastModified: new Date(),
    },
    ...blogUrls,
  ];
}
