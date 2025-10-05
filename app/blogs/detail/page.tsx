import React, { Suspense } from "react";
import BlogDetailPageClient from "./BlogDetailPageClient";

export default function BlogDetailPage() {
    return (
        <Suspense fallback={<div>Loading blog detail...</div>}>
            <BlogDetailPageClient />
        </Suspense>
    );
}
// import { BASE_URL } from "@/app/lib/api";
// import BlogClient from "./BlogClient";
// import { BlogViewModel } from "@/app/components/types";
// import { secureAxiosRequest } from "@/app/utils/secureAxiosRequest";

// type Props = { params: { slug: string } };

// export default async function BlogDetailPage({ params }: Props) {
//     const slug = params.slug;
//     const res = await secureAxiosRequest(`${BASE_URL}/api/blogs/detail?slug=${slug}`);
//     const data = res.data;
//     const blog: BlogViewModel | null = data?.Data ?? null;

//     if (!blog) return <div>Blog not found</div>;

//     return <BlogClient blog={blog} />;
// }
