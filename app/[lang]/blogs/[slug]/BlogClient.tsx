import { BlogViewModel } from "@/app/model/blog.model";
import LanguageSwitchInline from "./component/LanguageSwitchInline";
export default function BlogClient({ blog }: { blog: BlogViewModel }) {
    return (
        <div className="max-w-3xl mx-auto py-8 text-black">
            <LanguageSwitchInline blog={blog} />
            <div className="flex items-start gap-4 mb-6">
                {blog.Thumbnail && (
                    <img
                        src={blog.Thumbnail}
                        alt={blog.Title}
                        className="w-16 h-16 rounded-md object-cover flex-shrink-0"
                    />
                )}

                <div>
                    <h1 className="text-3xl font-bold mb-2">{blog.Title}</h1>
                    <p className="text-sm text-neutral-500">
                        {blog.Date} • {parseInt(blog.ReadTime)} min read • {blog.ViewCount} views
                    </p>
                </div>
            </div>

            <div
                className="text-lg leading-relaxed prose max-w-none whitespace-pre-wrap break-words"
                dangerouslySetInnerHTML={{ __html: blog.Content ?? "" }}
            />
        </div>

    );
}
