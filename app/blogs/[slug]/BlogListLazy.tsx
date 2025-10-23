"use client";
import { useEffect, useState, useRef } from "react";
import PostListSSR from "./PostListSSR";
import { BlogViewModel } from "@/app/model/blog.model";
import { BASE_URL } from "@/app/lib/api";
import { secureAxiosRequestClient } from "@/app/utils/secureAxiosRequest.client";

type Props = { slug: string, pageName?: string };

export default function BlogListLazy({ slug, pageName = "blogs" }: Props) {
  const [posts, setPosts] = useState<BlogViewModel[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const calledRef = useRef(false); // <- tránh gọi 2 lần

  useEffect(() => {
    if (calledRef.current) return; // đã gọi rồi
    calledRef.current = true;

    const fetchList = async () => {
      try {
        const response = await secureAxiosRequestClient(`${BASE_URL}/api/${pageName}/getlist`);
        const list: BlogViewModel[] = response.data.Data || [];
        setPosts(list.filter(b => b.Slug !== slug));
      } catch (err) {
        console.error("Fetch blog list error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchList();
  }, [slug]);

  return <PostListSSR posts={posts} loading={loading} />;
}
