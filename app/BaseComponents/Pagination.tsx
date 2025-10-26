// "use client";
// import * as React from "react";

// interface PaginationProps {
//   currentPage: number;
//   totalPages: number;
//   onPageChange: (page: number) => void;
// }

// export function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
//   if (totalPages <= 1) {
//     return null;
//   }

//   return (
//     <nav className="flex gap-2 justify-center items-center mt-6">
//       <button
//         className="px-3 py-2 text-sm bg-white rounded-md border border-gray-300 border-solid transition-colors hover:bg-gray-50"
//         disabled={currentPage === 1}
//         onClick={() => onPageChange(currentPage - 1)}
//         style={{
//           cursor: currentPage === 1 ? "not-allowed" : "pointer",
//           color: currentPage === 1 ? "#9ca3af" : "#374151",
//         }}
//       >
//         ← Trước
//       </button>
//       <span className="px-4 py-0 text-sm text-gray-500">
//         Trang {currentPage} / {totalPages}
//       </span>
//       <button
//         className="px-3 py-2 text-sm bg-white rounded-md border border-gray-300 border-solid transition-colors hover:bg-gray-50"
//         disabled={currentPage === totalPages}
//         onClick={() => onPageChange(currentPage + 1)}
//         style={{
//           cursor: currentPage === totalPages ? "not-allowed" : "pointer",
//           color: currentPage === totalPages ? "#9ca3af" : "#374151",
//         }}
//       >
//         Sau →
//       </button>
//     </nav>
//   );
// }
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

  const baseBtn =
    "inline-flex items-center justify-center rounded-lg border px-3 py-2 text-sm transition-colors bg-white border-gray-300 hover:bg-gray-50";
  const disabled =
    "opacity-50 pointer-events-none cursor-not-allowed";
  const numberBtn =
    "min-w-9 h-9 px-3 py-2 rounded-lg border text-sm";
  const activeNumber =
    "bg-black text-white border-black hover:bg-black";
  const normalNumber =
    "bg-white text-gray-700 border-gray-300 hover:bg-gray-50";

  return (
    <nav
      className="mt-6 flex items-center justify-center gap-2"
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
      <span className="md:hidden px-2 text-sm text-gray-500">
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
