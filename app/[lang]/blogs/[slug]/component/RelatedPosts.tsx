import { BlogViewModel } from "@/app/model/blog.model";
import Link from "next/link";
import React from "react";

interface RelatedPostsProps {
  currentSlug: string;
  currentTags?: string;
  limit?: number;
  allPosts: BlogViewModel[];
}

export default async function RelatedPosts({
  currentSlug,
  currentTags = "",
  limit = 3,
  allPosts = [] as BlogViewModel[],
}: RelatedPostsProps) {
  

  const related = allPosts
  .filter((post) => {
    const postTags = (post.Tags || "")
      .split(",")
      .map((t) => t.trim().toLowerCase());

      const currentArray = (currentTags || "")
      .split(",")
      .map((t) => t.trim().toLowerCase());

    return (
      post.Slug !== currentSlug &&
      postTags.some((t) => currentArray.includes(t))
    );
  })
  .slice(0, limit);


  if (related.length === 0) return null;

  return (
    <section className="mt-10 border-y py-8 text-gray-800 m-4">
      <h2 className="text-lg font-semibold mb-4">Related Articles</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {related.map((post) => (
          <Link
            key={post.Id}
            href={`/${post.Language}/blogs/${post.Slug}`}
            className="group block rounded-xl border border-gray-200 hover:shadow-md transition p-3"
          >
            {post.Thumbnail && (
              <img
                src={post.Thumbnail}
                alt={post.Title}
                className="rounded-lg w-full h-32 object-cover mb-3"
                loading="lazy"
              />
            )}
            <h3 className="font-medium group-hover:text-blue-600 line-clamp-2">
              {post.Title}
            </h3>
            {post.Summary && (
              <p className="text-sm text-gray-500 line-clamp-3 mt-1">
                {post.Summary}
              </p>
            )}
          </Link>
        ))}
      </div>
    </section>
  );
}
