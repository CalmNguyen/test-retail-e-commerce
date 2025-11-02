// export const revalidate = 60;
export const dynamic = "force-dynamic";
import BlogCard from "./components/BlogCard";
import { BASE_URL } from "../../lib/api";
import { secureAxiosRequestServer } from "../../utils/secureAxiosRequest.server";
import { BlogViewModel } from "../../model/blog.model";
import PaginationSSR from "../../BaseComponents/PaginationSSR";
import { isLocale, Locale } from "../../lib/i18n";
import { buildMetadata } from "../../lib/meta-i18n";
import { blogsMeta } from "./blogs.meta";
import { Metadata } from "next";

// ❌ xoá export const metadata
// ✅ thêm generateMetadata
export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: Locale }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const current = isLocale(lang) ? lang : "en";
  return buildMetadata(blogsMeta, current);
}
// app/blogs/page.tsx
type SP = { page?: string; limit?: string };

export default async function BlogListPage({
  params,
  searchParams,
}: {
  params: { lang: Locale } | Promise<{ lang: Locale }>;
  searchParams?: SP | Promise<SP>;
}) {
  // ✅ luôn await trước khi đọc thuộc tính
  const { lang } = await params;

  const sp = (await searchParams) ?? {};
  const page  = Number.isFinite(+sp.page!)  ? parseInt(sp.page!, 10)  : 1;
  const limit = Number.isFinite(+sp.limit!) ? parseInt(sp.limit!, 10) : 20;
  let blogList: BlogViewModel[] = [];
  let totalRows = 0;
  try {
    const response = await secureAxiosRequestServer(`${BASE_URL}/api/blogs/getlist?page=${page}&limit=${limit}&language=${lang}`);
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
          <BlogCard key={blog.Slug} blog={blog} type={`${lang}/blogs`} />
        ))}
      </div>

      <PaginationSSR page={page} totalPages={totalPages} />
    </div>
  );
}