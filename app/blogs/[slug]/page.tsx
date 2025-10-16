import React, { Suspense } from "react";
import { secureAxiosRequestServer } from "@/app/utils/secureAxiosRequest.server";
import { BASE_URL } from "@/app/lib/api";
import BlogClient from "./BlogClient";
import { BlogViewModel } from "@/app/model/blog.model";
import PostListSSR from "./PostListSSR";
import BlogListLazy from "./BlogListLazy";
// export async function generateStaticParams() {
//   // Gọi API lấy tất cả slug của blog
//   const response = await secureAxiosRequestServer(`${BASE_URL}/api/blogs/getlist`);
//   const slugs = response.data?.Data ?? [];

//   // Trả về mảng object { slug }
//   return slugs.map((blog: any) => ({ slug: blog.Slug }));
// }
export async function generateMetadata({ params }: any) {
    const { slug } = await params;

    try {
        const response = await secureAxiosRequestServer(`${BASE_URL}/api/blogs/detail?slug=${slug}`);
        const blog = response.data?.Data;

        return {
            title: blog?.Title ?? "Blog detail",
            description: blog?.Summary ?? "",
            openGraph: {
                title: blog?.Title,
                description: blog?.Summary,
                images: blog?.Thumbnail ? [blog.Thumbnail] : [],
            },
            twitter: {
                card: "summary_large_image",
                title: blog?.Title,
                description: blog?.Summary,
                images: blog?.Thumbnail ? [blog.Thumbnail] : [],
            },
        };
    } catch (err) {
        console.error("Metadata fetch error:", err);
        return { title: "Blog detail" };
    }
}

// ✅ SSR render trang blog
// export default async function BlogDetailPage({ params }: any) {
//     const { slug } = await params;
//     const hostUrl = BASE_URL;
//     let blogList: BlogViewModel[] = [];
//     try {
//         const response = await secureAxiosRequestServer(`${hostUrl}/api/blogs/getlist`);
//         const response1 = await secureAxiosRequestServer(`${hostUrl}/api/blogs/ViewCount?slug=${slug}`);
//         blogList = response.data.Data;
//     } catch (error) {
//         console.error("SSR Fetch error:", error);
//     }

//     if (!slug) {
//         return <div>Blog not found</div>;
//     }

//     try {
//         const response = await secureAxiosRequestServer(`${BASE_URL}/api/blogs/detail?slug=${slug}`);
//         const blog: BlogViewModel = response.data.Data;

//         if (!blog) {
//             return <div>Blog not found</div>;
//         }

//         blogList = blogList.filter((b) => b.Slug !== slug);

//         return (
//             <div className="max-w-3xl mx-auto px-3">
//                 <BlogClient blog={blog} />
//                 <PostListSSR posts={blogList} />
//             </div>
//         ); // BlogClient là client component, vẫn dùng bình thường
//     } catch (error) {
//         console.error("SSR Fetch error:", error);
//         return <div>Failed to load blog</div>;
//     }
// }

export default async function BlogDetailPage({ params }: any) {
    const { slug } = params;
    const hostUrl = BASE_URL;

    if (!slug) return <div>Blog not found</div>;

    try {
        // Fetch detail blog và blog list song song (cần render ngay)
        const detailRes = await secureAxiosRequestServer(`${hostUrl}/api/blogs/detail?slug=${slug}`);

        const blog: BlogViewModel = detailRes.data.Data;
        if (!blog) return <div>Blog not found</div>;
        
        // Fire-and-forget update view
        secureAxiosRequestServer(`${hostUrl}/api/blogs/ViewCount?slug=${slug}`)
            .catch(err => console.error("ViewCount error:", err));

        return (
            <div className="max-w-3xl mx-auto px-3">
                <BlogClient blog={blog} />
                <BlogListLazy slug={slug} />
            </div>
        );

    } catch (error) {
        console.error("SSR Fetch error:", error);
        return <div>Failed to load blog</div>;
    }
}
