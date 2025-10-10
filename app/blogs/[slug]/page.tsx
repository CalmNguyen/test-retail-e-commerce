import React, { Suspense } from "react";
import BlogDetailPageClient from "./BlogDetailPageClient";
import { secureAxiosRequestServer } from "@/app/utils/secureAxiosRequest.server";
import { BASE_URL } from "@/app/lib/api";
import BlogClient from "./BlogClient";
import { BlogViewModel } from "@/app/model/blog.model";

// export default function BlogDetailPage() {
//     return (
//         <Suspense fallback={<div>Loading blog detail...</div>}>
//             <BlogDetailPageClient searchParams={{
//                 slug: undefined
//             }} />
//         </Suspense>
//     );
// }
// import { BASE_URL } from "@/app/lib/api";
// import { BlogViewModel } from "@/app/components/types";
// import { secureAxiosRequestServer } from "@/app/utils/secureAxiosRequest.server";
// import BlogClient from "./BlogClient";

// ✅ Server Component (no "use client" here)
// export default async function BlogDetailPage({ searchParams }: { searchParams: { slug?: string } }) {
//     const slug = searchParams.slug;

//     if (!slug) {
//         return <div>Blog not found</div>;
//     }

//     try {
//         // fetch directly on the server
//         const response = await secureAxiosRequestServer(`${BASE_URL}/api/blogs/detail?slug=${slug}`);
//         const blog: BlogViewModel = response.data.Data;

//         if (!blog) {
//             return <div>Blog not found</div>;
//         }

//         return <BlogClient blog={blog} />; // this can stay as client component
//     } catch (error) {
//         console.error("SSR Fetch error:", error);
//         return <div>Failed to load blog</div>;
//     }
// }
// export async function generateMetadata({ searchParams }: { searchParams: { slug?: string } }) {
//     const resolvedParams = await searchParams;
//     const slug = resolvedParams.slug;
//     if (!slug) return { title: "Blog not found" };

//     try {
//         const response = await secureAxiosRequestServer(`${BASE_URL}/api/blogs/detail?slug=${slug}`);
//         const data = await response.data;
//         const blog = data?.Data;

//         return {
//             title: blog?.Title ?? "Blog detail",
//             description: blog?.Summary ?? "",
//             openGraph: {
//                 title: blog?.Title,
//                 description: blog?.Summary,
//                 images: blog?.Thumbnail ? [blog.Thumbnail] : [],
//             },
//             twitter: {
//                 card: "summary_large_image",
//                 title: blog?.Title,
//                 description: blog?.Summary,
//                 images: blog?.Thumbnail ? [blog.Thumbnail] : [],
//             },
//         };
//     } catch (err) {
//         console.error("Metadata fetch error:", err);
//         return { title: "Blog detail" };
//     }
// }

// ✅ SSR metadata từ slug trong params
export async function generateMetadata({ params }: { params: { slug: string } }) {
    const { slug } = params;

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
export default async function BlogDetailPage({ params }: { params: { slug: string } }) {
    const { slug } = params;

    if (!slug) {
        return <div>Blog not found</div>;
    }

    try {
        const response = await secureAxiosRequestServer(`${BASE_URL}/api/blogs/detail?slug=${slug}`);
        const blog: BlogViewModel = response.data.Data;

        if (!blog) {
            return <div>Blog not found</div>;
        }

        return <BlogClient blog={blog} />; // BlogClient là client component, vẫn dùng bình thường
    } catch (error) {
        console.error("SSR Fetch error:", error);
        return <div>Failed to load blog</div>;
    }
}