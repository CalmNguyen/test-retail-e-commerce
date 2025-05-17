"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";  // <-- dùng useSearchParams thay cho useParams
import BlogClient from "./BlogClient";
import { secureAxiosRequest } from "@/app/utils/secureAxiosRequest";
import { BASE_URL } from "@/app/lib/api";
import { BlogViewModel } from "@/app/components/types";

export default function BlogDetailPageClient() {
    const searchParams = useSearchParams();
    const slug = searchParams.get("slug");  // lấy slug từ query string

    const [blog, setBlog] = useState<BlogViewModel | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchBlog() {
            try {
                const response = await secureAxiosRequest(`${BASE_URL}/api/blogs/detail?slug=${slug}`);
                setBlog(response.data.Data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        }
        if (slug) fetchBlog();
    }, [slug]);

    if (loading) return <div>Loading...</div>;
    if (!blog) return <div>Blog not found</div>;

    return <BlogClient blog={blog} />;
}
