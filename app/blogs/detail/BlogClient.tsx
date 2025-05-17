"use client";

import { BlogViewModel } from "@/app/components/types";

export default function BlogClient({ blog }: { blog: BlogViewModel }) {
    return (
        <div className="max-w-3xl mx-auto py-8">
            <h1 className="text-3xl font-bold mb-4">{blog.title}</h1>
            <p className="text-sm text-neutral-500 mb-6">
                {blog.date} • {blog.readTime}
            </p>
            <img src={blog.thumbnail ?? ""} alt={blog.title} className="rounded-lg mb-6" />
            <p className="text-lg leading-relaxed">{blog.content}</p>
        </div>
    );
}
