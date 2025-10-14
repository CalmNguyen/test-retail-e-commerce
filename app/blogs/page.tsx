// "use client";

// import { useState, useEffect } from "react";
// import BlogCard from "./components/BlogCard";
// import BlogSearch from "./components/BlogSearch";
// import { BlogViewModel } from "../components/types";
// import { secureAxiosRequestClient } from "../utils/secureAxiosRequestClient";
// import { BASE_URL } from "../lib/api";

// export default function BlogListPage() {
//     const [blogList, setBlogList] = useState<BlogViewModel[]>([]);
//     const [search, setSearch] = useState("");
//     const hostUrl = BASE_URL

//     const filteredBlogs = blogList.filter((blog) =>
//         (blog?.title ?? "").toLowerCase().includes((search ?? "").toLowerCase())
//     );

//     const fetchData = async (searchText: any = "") => {
//         try {
//             const response = await secureAxiosRequestClient(`${hostUrl}/api/blogs/getlist?searchText=${searchText}`);
//             // Giả sử API trả về dạng { Data: BlogViewModel[] }
//             const data: BlogViewModel[] = response.data.Data;

//             // Gán dữ liệu trả về cho blogList
//             setBlogList(data);
//         } catch (error) {
//             console.error("Error fetching data:", error);
//         }
//     };
//     useEffect(() => {
//         const fetchDataAsync = async () => {
//             await fetchData();
//         };

//         fetchDataAsync();
//     }, []);
//     return (
//         <div className="max-w-6xl mx-auto px-4 py-6">
//             <BlogSearch onSearch={fetchData} />
//             <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
//                 {blogList.map((blog) => (
//                     <BlogCard key={blog.slug} blog={blog} />
//                 ))}
//             </div>

//             <div className="flex justify-center mt-8 space-x-2 text-sm">
//                 <button className="px-3 py-1 rounded border">&lt; Previous</button>
//                 <button className="px-3 py-1 rounded border bg-purple-600 text-white">1</button>
//                 <button className="px-3 py-1 rounded border">2</button>
//                 <span className="px-2">…</span>
//                 <button className="px-3 py-1 rounded border">Next &gt;</button>
//             </div>
//         </div>
//     );
// }
// "use client";

// import { useState, useEffect } from "react";
// import BlogCard from "./components/BlogCard";
// import BlogSearch from "./components/BlogSearch";
// import { BlogViewModel } from "../components/types";
// import { BASE_URL } from "../lib/api";
// import { secureAxiosRequestClient } from "../utils/secureAxiosRequest.client";

// export default function BlogListPage() {
//     const [blogList, setBlogList] = useState<BlogViewModel[]>([]);
//     const [search, setSearch] = useState("");
//     const hostUrl = BASE_URL

//     const filteredBlogs = blogList.filter((blog) =>
//         blog.Title.toLowerCase().includes(search.toLowerCase())
//     );
//     const fetchData = async (searchText: any = "") => {
//         try {
//             const response = await secureAxiosRequestClient(`${hostUrl}/api/blogs/getlist?searchText=${searchText}`);
//             // Giả sử API trả về dạng { Data: BlogViewModel[] }
//             const data: BlogViewModel[] = response.data.Data;

//             // Gán dữ liệu trả về cho blogList
//             setBlogList(data);
//         } catch (error) {
//             console.error("Error fetching data:", error);
//         }
//     };
//     useEffect(() => {
//         const fetchDataAsync = async () => {
//             await fetchData();
//         };

//         fetchDataAsync();
//     }, []);
//     return (
//         <div className="max-w-6xl mx-auto px-4 py-6">
//             <BlogSearch onSearch={fetchData} />
//             <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
//                 {blogList.map((blog) => (
//                     <BlogCard key={blog.Slug} blog={blog} />
//                 ))}
//             </div>

//             <div className="flex justify-center mt-8 space-x-2 text-sm">
//                 <button className="px-3 py-1 rounded border">&lt; Previous</button>
//                 <button className="px-3 py-1 rounded border bg-purple-600 text-white">1</button>
//                 <button className="px-3 py-1 rounded border">2</button>
//                 <span className="px-2">…</span>
//                 <button className="px-3 py-1 rounded border">Next &gt;</button>
//             </div>
//         </div>
//     );
// }
// export const revalidate = 60;
export const dynamic = "force-dynamic";
import BlogCard from "./components/BlogCard";
import BlogSearch from "./components/BlogSearch";
import { BASE_URL } from "../lib/api";
import { secureAxiosRequestServer } from "../utils/secureAxiosRequest.server";
import { BlogViewModel } from "../model/blog.model";

export default async function BlogListPage() {
  const hostUrl = BASE_URL;

  // Fetch SSR (chạy 100% trên server)
  let blogList: BlogViewModel[] = [];
  try {
    const response = await secureAxiosRequestServer(`${hostUrl}/api/blogs/getlist`);
    blogList = response.data.Data;
  } catch (error) {
    console.error("SSR Fetch error:", error);
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      {/* Search phải là client component */}
      {/* <BlogSearch onSearch={fetchData} /> */}

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {blogList.map((blog) => (
          <BlogCard key={blog.Slug} blog={blog} />
        ))}
      </div>

      <div className="flex justify-center mt-8 space-x-2 text-sm">
        <button className="px-3 py-1 rounded border">&lt; Previous</button>
        <button className="px-3 py-1 rounded border bg-purple-600 text-white">1</button>
        <button className="px-3 py-1 rounded border">2</button>
        <span className="px-2">…</span>
        <button className="px-3 py-1 rounded border">Next &gt;</button>
      </div>
    </div>
  );
}
