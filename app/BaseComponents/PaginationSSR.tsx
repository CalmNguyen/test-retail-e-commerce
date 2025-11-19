"use client";

import { useRouter } from "next/navigation";

export default function PaginationSSR({
  page,
  totalPages,
}: {
  page: number;
  totalPages: number;
}) {
  const router = useRouter();

  const goTo = (p: number) => {
    router.push(`/blogs?page=${p}`);
  };

  return (
    <div className="flex justify-center mt-8 space-x-2 text-sm text-black select-none">
  {/* Previous */}
  <button
    disabled={page <= 1}
    onClick={() => goTo(page - 1)}
    className="px-3 py-1 rounded-lg border transition-all duration-200 
       hover:bg-purple-100 hover:border-purple-500
       disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:border-gray-300"
    title="Previous"
  >
    &lt;
  </button>

  {/* Page numbers */}
  {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
    <button
      key={p}
      onClick={() => goTo(p)}
      className={`px-3 py-1 min-w-[36px] rounded-lg border transition-all duration-200
        ${
          p === page
            ? "bg-purple-600 text-white border-purple-600 shadow-sm cursor-default"
            : "hover:bg-purple-100 hover:border-purple-500"
        }`}
    >
      {p}
    </button>
  ))}

  {/* Next */}
  <button
    disabled={page >= totalPages}
    onClick={() => goTo(page + 1)}
    className="px-3 py-1 rounded-lg border transition-all duration-200
       hover:bg-purple-100 hover:border-purple-500
       disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:border-gray-300"
    title="Next"
  >
    &gt;
  </button>
</div>

  );
}
