import { MetadataRoute } from "next";
import { BASE_URL } from "@/app/lib/api";
import { secureAxiosRequestServer } from "@/app/utils/secureAxiosRequest.server";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Lấy danh sách blog từ API
  const response = await secureAxiosRequestServer(`${BASE_URL}/api/blogs/getlist?limit=${1000000}&page=1`);
  const blogs = response.data?.Data || [];

  const blogUrls = blogs.map((blog: any) => ({
    url: `https://ttsforfree.com/blogs/${blog.Slug}/`,
    lastModified: new Date(blog.UpdatedDate || blog.CreatedDate || Date.now()),
  }));

  const staticPages = [
    { url: "https://ttsforfree.com/books/", lastModified: new Date() },
    { url: "https://ttsforfree.com/speech-to-text/", lastModified: new Date() },
    { url: "https://ttsforfree.com/ocr/", lastModified: new Date() },
    { url: "https://ttsforfree.com/contact/", lastModified: new Date() },
    { url: "https://ttsforfree.com/about-us/", lastModified: new Date() },
    { url: "https://ttsforfree.com/privacy-policy/", lastModified: new Date() },
    { url: "https://ttsforfree.com/terms/", lastModified: new Date() },
    { url: "https://ttsforfree.com/careers/", lastModified: new Date() },
    { url: "https://ttsforfree.com/information-security/", lastModified: new Date() },
    { url: "https://ttsforfree.com/docs/", lastModified: new Date() },
    { url: "https://ttsforfree.com/blogs/", lastModified: new Date() },
  ];

  return [
    {
      url: "https://ttsforfree.com",
      lastModified: new Date(),
    },
    ...staticPages,
    ...blogUrls,
  ];
}
