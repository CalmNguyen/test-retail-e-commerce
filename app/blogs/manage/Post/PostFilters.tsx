"use client";
import * as React from "react";

interface PostFiltersProps {
  searchTerm: string;
  statusFilter: string;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onSearch: () => void;
}

export function PostFilters({
  searchTerm,
  statusFilter,
  onSearchChange,
  onStatusChange,
  onSearch
}: PostFiltersProps) {
  return (
    <section className="p-4 mb-4 bg-white rounded-lg border border-solid border-slate-200">
      <div className="grid gap-3 items-center grid-cols-[1fr_auto_auto] max-sm:gap-2 max-sm:grid-cols-[1fr]">
        <input
          className="px-3 py-2 text-sm rounded-md border border-gray-300 border-solid focus:outline-none focus:ring-2 focus:ring-blue-500"
          type="text"
          placeholder="Tìm kiếm bài viết..."
          value={searchTerm}
          onInput={(event) => onSearchChange((event.target as HTMLInputElement).value)}
          onKeyPress={(event) => {
            if (event.key === "Enter") {
              onSearch();
            }
          }}
        />
        <select
          className="px-3 py-2 text-sm bg-white rounded-md border border-gray-300 border-solid cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={statusFilter}
          onChange={(event) => onStatusChange(event.target.value)}
        >
          <option value="all">Tất cả trạng thái</option>
          <option value="draft">Nháp</option>
          <option value="published">Đã xuất bản</option>
          <option value="archived">Lưu trữ</option>
        </select>
        <button
          className="px-4 py-2 text-sm text-white bg-gray-500 rounded-md transition-all cursor-pointer border-[none] duration-[0.2s] hover:bg-gray-600"
          onClick={onSearch}
        >
          Tìm kiếm
        </button>
      </div>
    </section>
  );
}
