"use client";
import { useEffect, useState, useRef } from "react";
import PostListSSR from "./PostListSSR";
import { BlogViewModel } from "@/app/model/blog.model";

type Props = { slug: string, pageName?: string, allPosts?: BlogViewModel[] };

export default function BlogListLazy({ slug, pageName = "blogs", allPosts = [] }: Props) {
  const [posts, setPosts] = useState<BlogViewModel[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const calledRef = useRef(false); // <- tránh gọi 2 lần

  useEffect(() => {
    if (calledRef.current) return; // đã gọi rồi
    calledRef.current = true;

    const fetchList = async () => {
      setPosts(allPosts?.filter(b => b.Slug !== slug));
      // try {
      //   const response = await secureAxiosRequestClient(`${BASE_URL}/api/${pageName}/getlist`);
      //   const list: BlogViewModel[] = response.data.Data || [];
      //   setPosts(list.filter(b => b.Slug !== slug));
      // } catch (err) {
      //   console.error("Fetch blog list error:", err);
      // } finally {
      //   setLoading(false);
      // }
    };

    fetchList();
  }, [slug]);

  return <>
  <h2 className="text-lg font-semibold mb-4 text-gray-800 mt-4">Latest from Our Blog</h2>
    <PostListSSR posts={posts} loading={loading} />
  </>;
}
