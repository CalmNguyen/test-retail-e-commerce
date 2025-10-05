import Link from "next/link";
import { BlogViewModel } from "@/app/components/types";

export default function BlogCard({ blog }: { blog: BlogViewModel }) {
    return (
        <Link href={`/blogs/detail?slug=${blog.Slug}`}>
            <div className="rounded-lg shadow hover:shadow-xl transition overflow-hidden bg-white">
                <img src={blog.Thumbnail ?? ""} alt={blog.Title} className="w-full h-48 object-cover" />
                <div className="p-4">
                    <h2 className="text-lg font-bold">{blog.Title}</h2>
                    <p className="text-sm text-gray-600 mt-1">{blog.Summary}</p>
                    <div className="flex items-center gap-2 mt-4">
                        <div className="text-xs text-gray-500">
                            <p>{blog.Date} · {blog.ReadTime}</p>
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
}