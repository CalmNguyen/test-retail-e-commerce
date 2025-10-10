"use client";
import * as React from "react";
import { GroupRoleRow } from "./GroupRoleRow";
import { GroupRole } from "@/app/model/groupRole.mode";

export interface GroupRoleProps {
  posts: GroupRole[];
  post: GroupRole | null;
  loading: boolean;
  onEdit: (post: GroupRole) => void;
  onDelete: (postId: number) => void;
}

export function GroupRoleList({ posts, loading, onEdit, onDelete }: GroupRoleProps) {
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
          Không có dữ liệu
        </div>
      </section>
    );
  }

  return (
    <section className="overflow-hidden bg-white rounded-lg border border-solid border-slate-200">
      <header className="grid gap-4 p-4 text-sm font-semibold text-gray-700 border-b border-solid bg-slate-50 border-b-slate-200 grid-cols-[100px_1fr_120px_100px_140px] max-md:hidden">
        <div>STT</div>
        <div>Tên nhóm quyền</div>
        <div>Mô tả</div>
      </header>
      {posts.map((post) => (
        <GroupRoleRow
              key={post.Id}
              post={post}
              onEdit={onEdit}
              onDelete={onDelete} posts={[]} loading={loading}        
              />
      ))}
    </section>
  );
}
