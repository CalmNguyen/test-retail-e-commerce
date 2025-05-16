import Link from "next/link";

export default function BlogCard({ blog }: { blog: any }) {
    return (
        <Link href={`/blogs/${blog.slug}`}>
            <div className="rounded-lg shadow hover:shadow-xl transition overflow-hidden bg-white">
                <img src={blog.thumbnail} alt={blog.title} className="w-full h-48 object-cover" />
                <div className="p-4">
                    <h2 className="text-lg font-bold">{blog.title}</h2>
                    <p className="text-sm text-gray-600 mt-1">{blog.summary}</p>
                    <div className="flex items-center gap-2 mt-4">
                        <img src={blog.author.avatar} alt={blog.author.name} className="w-8 h-8 rounded-full" />
                        <div className="text-xs text-gray-500">
                            <p>{blog.author.name}</p>
                            <p>{blog.date} · {blog.readTime}</p>
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
}