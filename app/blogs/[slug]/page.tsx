import { notFound } from "next/navigation";
import { Metadata } from "next";

export const generateMetadata = async ({ params }: { params: { slug: string } }): Promise<Metadata> => {
    return {
        title: `${params.slug} - Blog Detail`,
    };
};

export default async function BlogDetailPage({ params }: { params: { slug: string } }) {
    const { slug } = await params;

    // Giả lập data
    const blog = await getBlogBySlug(slug); // <- Tạo hàm này

    if (!blog) return notFound();

    return (
        <div className="max-w-3xl mx-auto py-8">
            <h1 className="text-3xl font-bold mb-4">{blog.title}</h1>
            <p className="text-sm text-neutral-500 mb-6">{blog.date} • {blog.readTime}</p>
            <img src={blog.image} alt={blog.title} className="rounded-lg mb-6" />
            <p className="text-lg leading-relaxed">{blog.content}</p>
        </div>
    );
}

// Giả lập gọi API hoặc DB
async function getBlogBySlug(slug: string) {
    const blogs = [
        {
            slug: "nextjs-routing",
            title: "Understanding Next.js Routing",
            date: "May 16, 2025",
            readTime: "6 min read",
            image: "/images/nextjs.png",
            content: "This is a detailed blog post about routing in Next.js..."
        }
        // add more
    ];
    return blogs.find((blog) => blog.slug === slug);
}
