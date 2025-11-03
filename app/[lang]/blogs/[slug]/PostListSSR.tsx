// app/(blog)/[slug]/PostListSSR.tsx
import Link from "next/link";
import type { BlogViewModel } from "@/app/model/blog.model";

type Props = {
  posts: BlogViewModel[];
  loading?: boolean;
};

export default function PostListSSR({ posts, loading = false }: Props) {
  if (loading) {
    return (
      <section className="overflow-hidden bg-white rounded-lg border border-slate-200">
        <div className="p-12 text-center text-gray-500">Đang tải...</div>
      </section>
    );
  }

  if (!posts || posts.length === 0) {
    return (
      <section className="overflow-hidden bg-white rounded-lg border border-slate-200">
        <div className="p-12 text-center text-gray-500">Không có bài viết nào</div>
      </section>
    );
  }

  return (
    <section className="overflow-hidden bg-white rounded-lg border border-slate-200">
      <ul className="divide-y divide-slate-200">
        {posts.map((post) => (
          <li
            key={post.Slug}
            className="p-4 md:p-5 hover:bg-slate-50/60 transition-colors"
          >
            {/* MOBILE: giống detail — ảnh full, title lớn, summary dưới */}
            <Link
              href={`/${post.Language}/blogs/${post.Slug}`}
              className="md:hidden block"
              aria-label={post.Title}
            >
              <div className="relative w-full aspect-[16/9] overflow-hidden rounded-lg bg-slate-100">
                {post.Thumbnail ? (
                  <img
                    src={post.Thumbnail}
                    alt={post.Title ?? post.Slug}
                    className="h-full w-full object-cover"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-xs text-slate-400">
                    No image
                  </div>
                )}
              </div>

              <h3 className="mt-3 text-xl font-semibold leading-snug text-gray-900 line-clamp-2">
                {post.Title}
              </h3>

              {post.Summary ? (
                <p className="mt-1 text-sm leading-relaxed text-gray-600 line-clamp-3">
                  {post.Summary}
                </p>
              ) : null}

              <div className="mt-2 flex items-center gap-2 text-xs text-slate-500">
                {post.ReadTime ? <span>{parseInt(post.ReadTime)} min read</span> : null}
              </div>
            </Link>

            {/* DESKTOP: grid 3 cột giống list quản trị nhưng tinh gọn */}
            <div className="hidden md:grid md:grid-cols-[160px_1fr_auto] md:gap-5">
              {/* Ảnh */}
              <Link
                href={`/${post.Language}/blogs/${post.Slug}`}
                className="relative h-[96px] w-[160px] overflow-hidden rounded-md bg-slate-100"
                aria-label={post.Title}
              >
                {post.Thumbnail ? (
                  <img
                    src={post.Thumbnail}
                    alt={post.Title ?? post.Slug}
                    className="h-full w-full object-cover"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-xs text-slate-400">
                    No image
                  </div>
                )}
              </Link>

              {/* Thông tin */}
              <div className="min-w-0">
                <Link
                  href={`/${post.Language}/blogs/${post.Slug}`}
                  className="text-slate-900 hover:underline line-clamp-1 font-bold"
                >
                  {post.Title}
                </Link>
                {post.Summary ? (
                  <p className="mt-1 text-sm text-slate-600 line-clamp-2">
                    {post.Summary}
                  </p>
                ) : null}
              </div>

              {/* Read time (desktop) */}
              <div className="flex flex-col items-start text-sm text-slate-600 space-y-1 justify-center">
                <span>{post.Date}</span>
                {post.ReadTime ? <span>{parseInt(post.ReadTime)} min read</span> : null}
                <span>{post.ViewCount} views</span>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
