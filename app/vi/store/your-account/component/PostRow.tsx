"use client";
import { Post } from "@/app/model/blog.model";
import * as React from "react";

interface PostRowProps {
  post: Post;
  onEdit: (post: Post) => void;
  onDelete: (postId: number) => void;
  onStatusChange: (postId: number, status: boolean) => void;
}

export function PostRow({ post, onEdit, onDelete, onStatusChange }: PostRowProps) {
  return (
    <article className="grid gap-4 items-center p-4 border-b border-solid border-b-slate-100 grid-cols-[100px_1fr_120px_100px_140px] max-md:gap-3 max-md:p-4 max-md:grid-cols-[1fr]">
      <div className="max-md:flex max-md:gap-3 max-md:items-center">
        {post.Thumbnail ? (
          <img
            className="object-cover rounded-md border border-solid border-slate-200 h-[60px] w-[60px]"
            src={post.Thumbnail}
            alt={post.Title}
          />
        ) : (
          <div className="flex items-center justify-center text-xs text-gray-500 bg-gray-100 rounded-md h-[60px] w-[60px]">
            No image
          </div>
        )}
      </div>
      <div>
        <h3 className="mx-0 mt-0 mb-1 text-base font-semibold leading-snug text-gray-900">
          {post.Title}
        </h3>
        <p className="mx-0 mt-0 mb-1 text-sm leading-snug text-gray-500">
          /{post.Slug}
        </p>
        {post.Summary && (
          // <p className="overflow-hidden m-0 text-sm leading-snug text-gray-500 whitespace-nowrap text-ellipsis">
          //   {post.Summary}
          // </p>
          <p className="text-sm leading-snug text-gray-500 line-clamp-2 max-w-[400px]">
            {post.Summary}
          </p>
        )}
        {post.Tags && (
          <div className="flex flex-wrap gap-1 mt-1">
            {post.Tags.split(",").map((tag, index) => (
              <span
                className="px-1.5 py-0.5 text-xs text-blue-700 bg-blue-50 rounded"
                key={index}
              >
                {tag.trim()}
              </span>
            ))}
          </div>
        )}
      </div>
      <div>
        <select
          className="px-2 py-1 w-full text-xs bg-white rounded border border-gray-300 border-solid cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 text-stone-700"
          value={post.IsActive ? "true" : "false"}
          onChange={(event) => onStatusChange(post.Id, event.target.value === "true")}
        >
          <option value="true">Active</option>
          <option value="false">In-Active</option>
        </select>
      </div>
      <div className="text-sm text-gray-500">
        {post.ReadTime || "---"}
      </div>
      <div className="flex gap-2">
        <button
          className="px-2.5 py-1.5 text-xs text-white bg-emerald-500 rounded transition-all cursor-pointer border-[none] duration-[0.2s] hover:bg-emerald-600"
          onClick={() => onEdit(post)}
        >
          Sửa
        </button>
        <button
          className="px-2.5 py-1.5 text-xs text-white bg-red-500 rounded transition-all cursor-pointer border-[none] duration-[0.2s] hover:bg-red-600"
          onClick={() => onDelete(post.Id)}
        >
          Xóa
        </button>
      </div>
    </article>
  );
}
