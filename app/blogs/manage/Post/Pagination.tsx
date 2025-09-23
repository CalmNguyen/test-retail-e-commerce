"use client";
import * as React from "react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  return (
    <nav className="flex gap-2 justify-center items-center mt-6">
      <button
        className="px-3 py-2 text-sm bg-white rounded-md border border-gray-300 border-solid transition-colors hover:bg-gray-50"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        style={{
          cursor: currentPage === 1 ? "not-allowed" : "pointer",
          color: currentPage === 1 ? "#9ca3af" : "#374151",
        }}
      >
        ← Trước
      </button>
      <span className="px-4 py-0 text-sm text-gray-500">
        Trang {currentPage} / {totalPages}
      </span>
      <button
        className="px-3 py-2 text-sm bg-white rounded-md border border-gray-300 border-solid transition-colors hover:bg-gray-50"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        style={{
          cursor: currentPage === totalPages ? "not-allowed" : "pointer",
          color: currentPage === totalPages ? "#9ca3af" : "#374151",
        }}
      >
        Sau →
      </button>
    </nav>
  );
}
