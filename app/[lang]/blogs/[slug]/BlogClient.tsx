import { BlogViewModel } from "@/app/model/blog.model";
import LanguageSwitchInline from "./component/LanguageSwitchInline";
export default function BlogClient({ blog }: { blog: BlogViewModel }) {
    return (
        <div className="max-w-3xl mx-auto py-8 text-black">
            <LanguageSwitchInline blog={blog} />
            <h1 className="text-3xl font-bold mb-4">{blog.Title}</h1>
            <p className="text-sm text-neutral-500 mb-6">
                {blog.Date} • {parseInt(blog.ReadTime)} min read · {blog.ViewCount} Views
            </p>
            <img src={blog.Thumbnail ?? ""} alt={blog.Title} className="rounded-lg mb-6" />

            <div
                className="text-lg leading-relaxed prose max-w-none whitespace-pre-wrap break-words"
                dangerouslySetInnerHTML={{ __html: blog.Content ?? "" }}
            />
        </div>

    );
}
