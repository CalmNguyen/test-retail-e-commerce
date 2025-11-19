"use client";
import * as React from "react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

/** Tạo dãy số trang với ellipsis (…)
 * boundaryCount: số trang đầu/cuối luôn hiện
 * siblingCount: số trang hai bên current
 */
function buildPages(total: number, current: number, boundaryCount = 1, siblingCount = 1) {
  const range = (s: number, e: number) => Array.from({ length: e - s + 1 }, (_, i) => s + i);
  const start = range(1, Math.min(boundaryCount, total));
  const end = range(Math.max(total - boundaryCount + 1, boundaryCount + 1), total);

  const left = Math.max(
    Math.min(current - siblingCount, total - boundaryCount - siblingCount * 2 - 1),
    boundaryCount + 2
  );
  const right = Math.min(
    Math.max(current + siblingCount, boundaryCount + siblingCount * 2 + 2),
    end.length ? end[0] - 2 : total - 1
  );

  const middle = left <= right ? range(left, right) : [];

  const items: (number | "ellipsis-left" | "ellipsis-right")[] = [...start];
  if (left > boundaryCount + 2) items.push("ellipsis-left");
  if (left === boundaryCount + 2) items.push(boundaryCount + 1);
  items.push(...middle);
  if (right === (end[0] ?? total) - 2) items.push((end[0] ?? total) - 1);
  if (right < (end[0] ?? total) - 2) items.push("ellipsis-right");
  items.push(...end);

  // de-dup in case of overlaps
  return items.filter((v, i, a) => a.indexOf(v) === i);
}

export function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = React.useMemo(
    () => buildPages(totalPages, currentPage, 1, 1),
    [totalPages, currentPage]
  );

  const go = (p: number) => {
    if (p < 1 || p > totalPages || p === currentPage) return;
    onPageChange(p);
  };

  // Responsive: nhỏ gọn trên mobile, thoáng hơn trên desktop
  const baseBtn =
    "inline-flex items-center justify-center rounded-lg border transition-colors bg-white border-gray-300 hover:bg-gray-50 " +
    "px-2 py-1 text-xs md:px-3 md:py-2 md:text-sm focus:outline-none focus:ring-2 focus:ring-black/20";
  const disabled = "opacity-50 pointer-events-none cursor-not-allowed";
  const numberBtn =
    "rounded-lg border transition-colors px-2 py-1 text-xs md:min-w-10 md:h-10 md:px-3 md:py-2 md:text-sm focus:outline-none focus:ring-2 focus:ring-black/20";
  const activeNumber = "bg-black text-white border-black hover:bg-black";
  const normalNumber = "bg-white text-gray-700 border-gray-300 hover:bg-gray-50";

  return (
    <nav
      className="mt-0 flex items-center justify-center gap-2 text-gray-700"
      aria-label="Pagination"
      role="navigation"
    >
      {/* First / Prev */}
      <button
        type="button"
        className={`${baseBtn} ${currentPage === 1 ? disabled : ""}`}
        aria-label="First page"
        onClick={() => go(1)}
      >
        « First
      </button>
      <button
        type="button"
        className={`${baseBtn} ${currentPage === 1 ? disabled : ""}`}
        aria-label="Previous page"
        onClick={() => go(currentPage - 1)}
      >
        ‹ Prev
      </button>

      {/* Numbers (ẩn bớt trên mobile) */}
      <div className="hidden md:flex items-center gap-2">
        {pages.map((p, idx) =>
          typeof p === "number" ? (
            <button
              key={`p-${p}-${idx}`}
              type="button"
              aria-current={p === currentPage ? "page" : undefined}
              className={[
                numberBtn,
                p === currentPage ? activeNumber : normalNumber,
              ].join(" ")}
              onClick={() => go(p)}
            >
              {p}
            </button>
          ) : (
            <span
              key={p + "-" + idx}
              className="px-2 text-gray-400 select-none"
              aria-hidden
            >
              …
            </span>
          )
        )}
      </div>

      {/* Mobile summary */}
      <span className="md:hidden px-2 text-xs text-gray-600">
        {currentPage} / {totalPages}
      </span>

      {/* Next / Last */}
      <button
        type="button"
        className={`${baseBtn} ${currentPage === totalPages ? disabled : ""}`}
        aria-label="Next page"
        onClick={() => go(currentPage + 1)}
      >
        Next ›
      </button>
      <button
        type="button"
        className={`${baseBtn} ${currentPage === totalPages ? disabled : ""}`}
        aria-label="Last page"
        onClick={() => go(totalPages)}
      >
        Last »
      </button>
    </nav>
  );
}
