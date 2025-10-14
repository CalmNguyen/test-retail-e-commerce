"use client";

import { BlogViewModel } from "@/app/model/blog.model";


export default function BlogClient({ blog }: { blog: BlogViewModel }) {
    return (
        <div className="max-w-3xl mx-auto py-8 text-black px-3">
            <h1 className="text-3xl font-bold mb-4">{blog.Title}</h1>
            <p className="text-sm text-neutral-500 mb-6">
                {blog.Date} • {blog.ReadTime}
            </p>
            <img src={blog.Thumbnail ?? ""} alt={blog.Title} className="rounded-lg mb-6" />

            <div
                className="text-lg leading-relaxed"
                dangerouslySetInnerHTML={{ __html: blog.Content ?? "" }}
            />
        </div>

    );
}
