// "use client";

// import { useEffect, useState } from "react";
// import { useSearchParams } from "next/navigation";  // <-- dùng useSearchParams thay cho useParams
// import BlogClient from "./BlogClient";
// import { BASE_URL } from "@/app/lib/api";
// import { BlogViewModel } from "@/app/components/types";
// import { secureAxiosRequestClient } from "@/app/utils/secureAxiosRequest.client";

// export default function BlogDetailPageClient() {
//     const searchParams = useSearchParams();
//     const slug = searchParams.get("slug");  // lấy slug từ query string

//     const [blog, setBlog] = useState<BlogViewModel | null>(null);
//     const [loading, setLoading] = useState(true);

//     useEffect(() => {
//         async function fetchBlog() {
//             try {
//                 const response = await secureAxiosRequestClient(`${BASE_URL}/api/blogs/detail?slug=${slug}`);
//                 setBlog(response.data.Data);
//             } catch (error) {
//                 console.error(error);
//             } finally {
//                 setLoading(false);
//             }
//         }
//         if (slug) fetchBlog();
//     }, [slug]);

//     if (loading) return <div>Loading...</div>;
//     if (!blog) return <div>Blog not found</div>;

//     return <BlogClient blog={blog} />;
// }
// import { BASE_URL } from "@/app/lib/api";
// import { secureAxiosRequestServer } from "@/app/utils/secureAxiosRequest.server";
// import BlogClient from "./BlogClient";
// import { BlogViewModel } from "@/app/model/blog.model";

// // ✅ Server Component (no "use client" here)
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
