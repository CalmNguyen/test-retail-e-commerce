"use client";
import * as React from "react";
import { PostRow } from "./PostRow";
import { Post } from "@/app/model/blog.model";

interface PostListProps {
  posts: Post[];
  loading: boolean;
  onCreate: (post?: Post) => void;
  onEdit: (post: Post) => void;
  onDelete: (postId: number) => void;
  onStatusChange: (postId: number, status: boolean) => void;
}

export function PostList({ posts, loading, onEdit, onDelete, onStatusChange, onCreate }: PostListProps) {
  if (loading) {
    return (
      <section className="overflow-hidden bg-white rounded-lg border border-solid border-slate-200">
        <div className="p-12 text-center text-gray-500">Đang tải...</div>
      </section>
    );
  }

  if (posts.length === 0) {
    return (
      <section className="overflow-hidden bg-white rounded-lg border border-solid border-slate-200">
        <div className="p-12 text-center text-gray-500">
          Không có bài viết nào
        </div>
      </section>
    );
  }

  return (
    <section className="overflow-hidden bg-white rounded-lg border border-solid border-slate-200">
      <header className="grid gap-4 p-4 text-sm font-semibold text-gray-700 border-b border-solid bg-slate-50 border-b-slate-200 grid-cols-[100px_1fr_120px_100px_140px] max-md:hidden">
        <div>Ảnh</div>
        <div>Thông tin</div>
        <div>Trạng thái</div>
        <div>Thời gian đọc</div>
        <div>Thao tác</div>
      </header>
      {posts.map((post) => (
        <PostRow
          key={post.Slug}
          post={post}
          onCreate={onCreate}
          onEdit={onEdit}
          onDelete={onDelete}
          onStatusChange={onStatusChange}
        />
      ))}
    </section>
  );
}
