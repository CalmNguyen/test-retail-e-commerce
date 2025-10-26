import React, { Suspense } from "react";
import { secureAxiosRequestServer } from "@/app/utils/secureAxiosRequest.server";
import { BASE_URL } from "@/app/lib/api";
import BlogClient from "./BlogClient";
import { BlogViewModel } from "@/app/model/blog.model";
import BlogListLazy from "./BlogListLazy";
import HelpfulFeedback from "./component/HelpfulFeedback";
import RelatedPosts from "./component/RelatedPosts";
export async function generateMetadata({ params }: any) {
    const { slug } = await params;

    try {
        const response = await secureAxiosRequestServer(`${BASE_URL}/api/blogs/detail?slug=${slug}`);
        const blog: BlogViewModel = response.data?.Data;

        return {
            title: blog?.MetaTitle ?? "Blog detail",
            description: blog?.MetaDescription ?? "",
            keywords: blog?.Tags ?? "",
            alternates: { canonical: `https://ttsforfree.com/blogs/${slug}` },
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
        const detailRes = await secureAxiosRequestServer(`${hostUrl}/api/blogs/detail?slug=${slug}`);

        const blog: BlogViewModel = detailRes.data.Data;
        if (!blog) return <div>Blog not found</div>;

        const res = await fetch(`${BASE_URL}/api/blogs/getlist`, {
            next: { revalidate: 3600 },
        });
        const data = await res.json();
        const allPosts: BlogViewModel[] = data?.Data ?? [];

        // Fire-and-forget update view
        secureAxiosRequestServer(`${hostUrl}/api/blogs/ViewCount?slug=${slug}`)
            .catch(err => console.error("ViewCount error:", err));

        return (
            <div className="max-w-3xl mx-auto px-3">
                <BlogClient blog={blog} />
                <HelpfulFeedback
                    slug={blog.Slug}
                    initialCounts={{
                        likes: blog.LikeCount ?? 0, // map to your model fields if available
                        dislikes: blog.DislikeCount ?? 0,
                    }}
                    className="mt-10"
                />
                <RelatedPosts currentSlug={slug} currentTags={blog.Tags ?? ""} allPosts={allPosts}/>
                <BlogListLazy slug={slug} allPosts={allPosts}/>
            </div>
        );

    } catch (error) {
        console.error("SSR Fetch error:", error);
        return <div>Failed to load blog</div>;
    }
}
