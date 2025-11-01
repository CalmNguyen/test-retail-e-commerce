// export const revalidate = 60;
export const dynamic = "force-dynamic";
import BlogCard from "./components/BlogCard";
import { BASE_URL } from "../../lib/api";
import { secureAxiosRequestServer } from "../../utils/secureAxiosRequest.server";
import { BlogViewModel } from "../../model/blog.model";
import { blogService } from "../service/blogService";
import PaginationSSR from "../../BaseComponents/PaginationSSR";
export const metadata = {
  title: "Blog – Guides, Tutorials & Product Updates | TTSForFree",
  description:
    "Read tips, tutorials, and product updates about Text-to-Speech, OCR, and Speech-to-Text. Practical guides for creators and developers.",
  alternates: { canonical: "https://ttsforfree.com/blogs" },
  openGraph: {
    title: "TTSForFree Blog",
    description:
      "Guides and tutorials on TTS, OCR, Speech-to-Text, SEO tips, and product updates.",
    url: "https://ttsforfree.com/blogs",
    siteName: "TTSForFree",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "TTSForFree Blog",
    description:
      "Tutorials and updates for creators & developers using TTS, OCR, and STT.",
  },
};
// app/blogs/page.tsx

export default async function BlogListPage({
  searchParams,
}: {
  // Next 14.2+/15 có thể trả Promise cho searchParams
  searchParams?: Promise<{ page?: string; limit?: string }>;
}) {
  const sp = (await searchParams) ?? {};

  const page = Number.parseInt(sp.page ?? "1", 10);
  const limit = Number.parseInt(sp.limit ?? "20", 10);
  let blogList: BlogViewModel[] = [];
  let totalRows = 0;
  try {
    const response = await secureAxiosRequestServer(`${BASE_URL}/api/blogs/getlist?page=${page}&limit=${limit}`);
    blogList = response.data.Data;
    totalRows = response.data.TotalRows;
  } catch (error) {
    console.error("SSR Fetch error:", error);
  }

  const totalPages = Math.ceil(totalRows / limit);
  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {blogList.map((blog) => (
          <BlogCard key={blog.Slug} blog={blog} type="blogs" />
        ))}
      </div>

      <PaginationSSR page={page} totalPages={totalPages} />
    </div>
  );
}