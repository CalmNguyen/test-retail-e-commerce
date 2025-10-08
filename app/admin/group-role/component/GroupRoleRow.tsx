"use client";
import * as React from "react";
import { GroupRoleProps } from "./GroupRoleList";

export function GroupRoleRow({ post, onEdit, onDelete }: GroupRoleProps) {
  return (
    <article className="grid gap-4 items-center p-4 border-b border-solid border-b-slate-100 grid-cols-[100px_1fr_120px_100px_140px] max-md:gap-3 max-md:p-4 max-md:grid-cols-[1fr]">
      
      <div className="text-sm text-gray-500">
        {post?.RowNumber}
      </div>
      <div className="text-sm text-gray-500">
        {post?.GroupRoleName}
      </div>
      <div className="text-sm text-gray-500">
        {post?.Description}
      </div>
      <div className="flex gap-2">
        <button
          className="px-2.5 py-1.5 text-xs text-white bg-emerald-500 rounded transition-all cursor-pointer border-[none] duration-[0.2s] hover:bg-emerald-600"
          onClick={() => post && onEdit(post)}
          disabled={!post}
        >
          Sửa
        </button>
        <button
          className="px-2.5 py-1.5 text-xs text-white bg-red-500 rounded transition-all cursor-pointer border-[none] duration-[0.2s] hover:bg-red-600"
          onClick={() => post && onDelete(post.Id)}
        >
          Xóa
        </button>
      </div>
    </article>
  );
}
