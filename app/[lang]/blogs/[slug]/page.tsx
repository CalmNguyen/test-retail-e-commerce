import React, { Suspense } from "react";
import { secureAxiosRequestServer } from "@/app/utils/secureAxiosRequest.server";
import { BASE_URL } from "@/app/lib/api";
import { BlogViewModel } from "@/app/model/blog.model";
import BlogListLazy from "./BlogListLazy";
import HelpfulFeedback from "./component/HelpfulFeedback";
import RelatedPosts from "./component/RelatedPosts";
import { FaqItem } from "@/app/model/base.model";
import FaqJsonLd from "@/app/BaseComponents/seo/FaqJsonLd";
import { FAQList } from "@/app/BaseComponents/faq/FAQList";
import BlogClient from "./BlogClient";
// export async function generateMetadata({ params }: any) {
//     const { slug, lang } = await params;

//     try {
//         const response = await secureAxiosRequestServer(`${BASE_URL}/api/blogs/detail?slug=${slug}`);
//         const blog: BlogViewModel = response.data?.Data;

//         return {
//             title: blog?.MetaTitle ?? "Blog detail",
//             description: blog?.MetaDescription ?? "",
//             keywords: blog?.Tags ?? "",
//             alternates: { canonical: `https://ttsforfree.com/${lang}/blogs/${slug}` },
//             openGraph: {
//                 title: blog?.MetaTitle,
//                 description: blog?.MetaDescription,
//                 images: blog?.Thumbnail ? [blog.Thumbnail] : [],
//             },
//             twitter: {
//                 card: "summary_large_image",
//                 title: blog?.MetaTitle,
//                 description: blog?.MetaDescription,
//                 images: blog?.Thumbnail ? [blog.Thumbnail] : [],
//             },
//         };
//     } catch (err) {
//         console.error("Metadata fetch error:", err);
//         return { title: "Blog detail" };
//     }
// }
export async function generateMetadata({ params }: any) {
  const { slug, lang } = await params;
  const response = await secureAxiosRequestServer(`${BASE_URL}/api/blogs/detail?slug=${slug}`);
  const blog: BlogViewModel = response.data?.Data;

  const canonical = blog?.Group?.Alternates?.[blog.Language]
    ? `https://ttsforfree.com${blog.Group.Alternates[blog.Language]}`
    : `https://ttsforfree.com/${blog?.Language ?? lang}/blogs/${blog?.Slug}/`;

  const languages = Object.entries(blog?.Group?.Alternates ?? {}).reduce<Record<string, string>>(
    (acc, [k, v]) => (v ? (acc[k] = `https://ttsforfree.com${v}`, acc) : acc),
    {}
  );

  return {
    title: blog?.MetaTitle ?? blog?.Title ?? "Blog detail",
    description: blog?.MetaDescription ?? blog?.Summary ?? "",
    alternates: { canonical, languages },
    openGraph: {
      title: blog?.MetaTitle ?? blog?.Title,
      description: blog?.MetaDescription ?? blog?.Summary,
      images: blog?.Thumbnail ? [blog.Thumbnail] : [],
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: blog?.MetaTitle ?? blog?.Title,
      description: blog?.MetaDescription ?? blog?.Summary,
      images: blog?.Thumbnail ? [blog.Thumbnail] : [],
    },
  };
}

export default async function BlogDetailPage({ params }: any) {
    const { slug, lang } = await params;
    const hostUrl = BASE_URL;

    if (!slug) return <div>Blog not found</div>;

    try {
        // Fetch detail blog và blog list song song (cần render ngay)
        const detailRes = await secureAxiosRequestServer(`${hostUrl}/api/blogs/detail?slug=${slug}`);

        const blog: BlogViewModel = detailRes.data.Data;
        if (!blog || blog.Language != lang) return <div className="text-black align-middle justify-center">Blog not found</div>;

        const faq: FaqItem[] = (() => {
            try {
                const raw: any[] = blog.FaqsJson ? JSON.parse(blog.FaqsJson) : [];
                return (raw || [])
                    .map((x, i) => ({
                        q: String(x?.q ?? "").trim(),
                        a: String(x?.a ?? "").trim(),
                        order: Number.isFinite(x?.order) ? Number(x.order) : i,
                    }))
                    .filter(x => x.q.length > 0 && x.a.length > 0)
                    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
            } catch {
                return [];
            }
        })();
        const withJsonLd = true;
        const jsonLdId = `ld-faq-${slug}`; // tránh trùng id khi có nhiều script

        // const res = await fetch(`${BASE_URL}/api/blogs/getlist?page=1&limit=20`, {
        //     next: { revalidate: 3600 },
        // });
        // const data = await res.json();
        const response = await secureAxiosRequestServer(`${BASE_URL}/api/blogs/getlist?language=${lang}`);
        const data = response.data;
        const allPosts: BlogViewModel[] = data?.Data ?? [];

        // Fire-and-forget update view
        secureAxiosRequestServer(`${hostUrl}/api/blogs/ViewCount?slug=${slug}`)
            .catch(err => console.error("ViewCount error:", err));

        return (
            <div className="max-w-3xl mx-auto px-3">
                {withJsonLd && faq?.length ? <FaqJsonLd id={jsonLdId ?? "ld-faq"} items={faq} /> : null}
                <BlogClient blog={blog} lang={lang} />
                {faq?.length ? <FAQList items={faq} /> : null}
                <HelpfulFeedback
                    slug={blog.Slug}
                    initialCounts={{
                        likes: blog.LikeCount ?? 0, // map to your model fields if available
                        dislikes: blog.DislikeCount ?? 0,
                    }}
                    className="mt-10"
                />
                <RelatedPosts currentSlug={slug} currentTags={blog.Tags ?? ""} allPosts={allPosts} />
                <BlogListLazy slug={slug} allPosts={allPosts} />
            </div>
        );

    } catch (error) {
        console.error("SSR Fetch error:", error);
        return <div>Failed to load blog</div>;
    }
}
