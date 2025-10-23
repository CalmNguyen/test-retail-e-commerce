import { BlogViewModel } from "@/app/model/blog.model";
import Link from "next/link";

export default function BlogCard({ blog, type }: { blog: BlogViewModel, type: string | "blogs" }) {
    return (
        <Link href={`/${type}/${blog.Slug}`}>
            <div className="rounded-lg shadow hover:shadow-xl transition overflow-hidden bg-white flex flex-col h-full">
                <img
                    src={blog.Thumbnail ?? ""}
                    alt={blog.Title}
                    className="w-full h-48 object-cover"
                />
                <div className="p-4 flex-1 flex flex-col">
                    <h2 className="text-lg font-bold text-black">{blog.Title}</h2>

                    {/* Summary với giới hạn số dòng */}
                    <p className="text-sm text-gray-600 mt-1 line-clamp-3">
                        {blog.Summary}
                    </p>

                    <div className="mt-auto flex items-center justify-between gap-2">
                        <div className="text-xs text-gray-500">
                            <p>{blog.Date} · {parseInt(blog.ReadTime)} min read · {blog.ViewCount} Views</p>
                        </div>
                        {/* Xem thêm */}
                        <span className="text-xs text-blue-500 hover:underline">Xem thêm</span>
                    </div>
                </div>
            </div>
        </Link>

    );
}