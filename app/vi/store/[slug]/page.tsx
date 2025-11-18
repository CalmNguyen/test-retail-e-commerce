import React, { Suspense } from "react";
import { secureAxiosRequestServer } from "@/app/utils/secureAxiosRequest.server";
import { BASE_URL } from "@/app/lib/api";
import { BlogViewModel } from "@/app/model/blog.model";
import BlogClient from "@/app/[lang]/blogs/[slug]/BlogClient";
import BlogListLazy from "@/app/[lang]/blogs/[slug]/BlogListLazy";
export async function generateMetadata({ params }: any) {
    const { slug } = await params;

    try {
        const response = await secureAxiosRequestServer(`${BASE_URL}/api/store/detail?slug=${slug}`);
        const blog : BlogViewModel = response.data?.Data;

        var b  = secureAxiosRequestServer(`${BASE_URL}/api/store/ViewCount?slug=${slug}`)
                    .catch(err => console.error("ViewCount error:", err));
        return {
            title: blog?.MetaTitle ?? "Blog detail",
            description: blog?.MetaDescription ?? "",
            keywords: blog?.Tags ?? "",
            alternates: { canonical: `https://ttsforfree.com/store/${slug}` },
            openGraph: {
                title: blog?.MetaTitle,
                description: blog?.MetaDescription,
                images: blog?.Thumbnail ? [blog.Thumbnail] : [],
            },
            twitter: {
                card: "summary_large_image",
                title: blog?.MetaTitle,
                description: blog?.MetaDescription,
                images: blog?.Thumbnail ? [blog.Thumbnail] : [],
            },
        };
    } catch (err) {
        console.error("Metadata fetch error:", err);
        return { title: "Blog detail" };
    }
}

export default async function BlogDetailPage({ params }: any) {
    const { slug } = await params;
    const hostUrl = BASE_URL;

    if (!slug) return <div>Blog not found</div>;

    try {
        // Fetch detail blog và blog list song song (cần render ngay)
        const detailRes = await secureAxiosRequestServer(`${hostUrl}/api/store/detail?slug=${slug}`);

        const blog: BlogViewModel = detailRes.data.Data;
        if (!blog) return <div>Blog not found</div>;

        // Fire-and-forget update view
        secureAxiosRequestServer(`${hostUrl}/api/store/ViewCount?slug=${slug}`)
            .catch(err => console.error("ViewCount error:", err));

        return (
            <div className="max-w-3xl mx-auto px-3">
                <BlogClient blog={blog} lang="vi" />
                <BlogListLazy slug={slug} pageName="store" />
            </div>
        );

    } catch (error) {
        console.error("SSR Fetch error:", error);
        return <div>Failed to load blog</div>;
    }
}
