"use client";
import * as React from "react";

interface PostHeaderProps {
  onAddPost: () => void;
}

export function PostHeader({ onAddPost }: PostHeaderProps) {
  return (
    <header className="px-6 py-4 mb-6 bg-white border-b border-solid border-b-slate-200">
      <div className="flex justify-between items-center mx-auto my-0 max-w-[1200px]">
        <h1 className="m-0 text-2xl font-semibold text-gray-900">
          Quản lý tài khoản của bạn
        </h1>
        <button
          className="px-4 py-2.5 text-sm font-medium text-white bg-blue-500 rounded-lg transition-all cursor-pointer border-[none] duration-[0.2s] hover:bg-blue-600"
          onClick={onAddPost}
        >
          + Thêm tài khoản mới
        </button>
      </div>
    </header>
  );
}
