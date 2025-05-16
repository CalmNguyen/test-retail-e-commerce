"use client";

import { useState } from "react";
import BlogCard from "./components/BlogCard";
import BlogSearch from "./components/BlogSearch";
import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
const blogList = [
    {
        slug: "faunadb-alternatives-2025",
        title: "The 9 best FaunaDB alternatives for 2025",
        summary: "Looking for a FaunaDB alternative to migrate to...",
        thumbnail: "/images/fauna.jpg",
        author: { name: "Nefe Emaderho-Atori", avatar: "/images/avatars/1.jpg" },
        date: "May 13, 2025",
        readTime: "7 min read",
    },
    {
        slug: "nextjs-routing",
        title: "Techniques to circulate and record knowledge in engineering teams",
        summary: "From onboarding to bug tracking...",
        thumbnail: "/images/next.jpg",
        author: { name: "Marie Starck", avatar: "/images/avatars/2.jpg" },
        date: "May 12, 2025",
        readTime: "4 min read",
    },
    // thêm các blog khác...
];

export default function BlogListPage() {
    const [search, setSearch] = useState("");

    const filteredBlogs = blogList.filter((blog) =>
        blog.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="max-w-6xl mx-auto px-4 py-6">
            <Navigation />
            <BlogSearch onSearch={setSearch} />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filteredBlogs.map((blog) => (
                    <BlogCard key={blog.slug} blog={blog} />
                ))}
            </div>

            <div className="flex justify-center mt-8 space-x-2 text-sm">
                <button className="px-3 py-1 rounded border">&lt; Previous</button>
                <button className="px-3 py-1 rounded border bg-purple-600 text-white">1</button>
                <button className="px-3 py-1 rounded border">2</button>
                <span className="px-2">…</span>
                <button className="px-3 py-1 rounded border">Next &gt;</button>
            </div>
            <Footer />
        </div>
    );
}
