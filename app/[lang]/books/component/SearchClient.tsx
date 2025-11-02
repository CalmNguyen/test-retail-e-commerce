"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { BooksSearchResponse, BookItem } from "@/app/model/books.model";
import BookCard from "./BookCard";
import { BASE_URL } from "@/app/lib/api";
import { LoadingOverlay } from "@/app/BaseComponents/LoadingSpinner";
import { secureAxiosRequestClient } from "@/app/utils/secureAxiosRequest.client";
import { logEvent } from "@/app/lib/ga";
import { Lang } from "@/app/lib/meta-i18n";

type Props = {
  initialQuery: string;
  initialData: BooksSearchResponse | null;
  defaultPageSize?: number;
  lang: Lang;
};
type Dict = Record<
  Lang,
  {
    generating: string;
    placeholder: string;
    search: string;
    searching: string;
    loading: string;
    noResultsYet: string;
    error: (msg: string) => string;
    results: (total: number, page: number, totalPages: number) => string;
    prev: string;
    next: string;
  }
>;

const dict: Dict = {
  en: {
    generating: "Generating...",
    placeholder: "Search by title, author, or ISBN…",
    search: "Search",
    searching: "Searching…",
    loading: "Loading results…",
    noResultsYet: "No results yet. Try a keyword.",
    error: (msg) => msg,
    results: (total, page, totalPages) =>
      `About ${total.toLocaleString()} results · Page ${page} / ${totalPages}`,
    prev: "Prev",
    next: "Next",
  },
  vi: {
    generating: "Đang tạo...",
    placeholder: "Tìm theo tên sách, tác giả hoặc ISBN…",
    search: "Tìm kiếm",
    searching: "Đang tìm…",
    loading: "Đang tải kết quả…",
    noResultsYet: "Chưa có kết quả. Hãy thử từ khóa khác.",
    error: (msg) => msg,
    results: (total, page, totalPages) =>
      `Khoảng ${total.toLocaleString()} kết quả · Trang ${page} / ${totalPages}`,
    prev: "Trước",
    next: "Sau",
  },
};
export default function SearchClient({ initialQuery, initialData, defaultPageSize = 20, lang }: Props) {
  const [q, setQ] = useState(initialQuery);
  const [data, setData] = useState<BooksSearchResponse | null>(initialData);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const page = data?.Page ?? 1;
  const pageSize = data?.PageSize ?? defaultPageSize;
  const total = data?.TotalItems ?? 0;
  const totalPages = useMemo(() => (total > 0 ? Math.ceil(total / pageSize) : 0), [total, pageSize]);

  const d = dict[lang]

  async function runSearch(nextPage = 1) {
    if (abortRef.current) abortRef.current.abort();
    topRef.current?.scrollIntoView({ behavior: "smooth" });
    const ac = new AbortController();
    abortRef.current = ac;
    setLoading(true);
    setErr(null);
    setData([] as any); // reset data để hiện loading

    try {
      // const url = new URL(`${BASE_URL}${API_PATH}`, window.location.origin);
      // url.searchParams.set("q", q.trim());
      // url.searchParams.set("page", String(nextPage));
      // url.searchParams.set("pageSize", String(pageSize));

      // const r = await fetch(url.toString(), { signal: ac.signal });
      // if (!r.ok) throw new Error(`Search failed (${r.status})`);
      var r = await secureAxiosRequestClient(`${BASE_URL}/api/book/search?q=${encodeURIComponent(q.trim())}&page=${nextPage}&pageSize=${pageSize}`);
      const json: BooksSearchResponse = await r.data;
      setData(json);
    } catch (e: any) {
      if (e?.name !== "AbortError") setErr(e?.message || "Search error");
    } finally {
      setLoading(false);
      logEvent("book_search", `filter:${q.trim()}`, "Book search executed");
    }
  }

  useEffect(() => {
    if (!initialData && initialQuery) runSearch(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
const topRef = useRef<HTMLDivElement>(null);
  return (
    <>
      {loading ? (
        <div className="flex justify-center items-center mt-4">
          <LoadingOverlay isLoading={loading} />
          <span className="ml-2">{d.generating}</span>
        </div>
      ) : (
        ""
      )}
      {/* Search bar */}
      <div className="mb-6 flex items-center gap-2">
        <div ref={topRef}></div>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && runSearch(1)}
          placeholder={d.placeholder}
          className="w-full rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-stone-400"
        />
        <button
          onClick={() => runSearch(1)}
          className="whitespace-nowrap rounded-xl bg-stone-900 px-4 py-3 text-white hover:bg-stone-800"
        >
          {loading ? d.searching : d.search}
        </button>
      </div>

      {/* Status */}
      <div className="mb-4 text-sm text-stone-600">
        {err ? (
          <span className="text-red-600">{err}</span>
        ) : loading ? (
          <span className="animate-pulse">{d.loading}</span>
        ) : total ? (
          <span>
            About <b>{total.toLocaleString()}</b> results · Page <b>{page}</b> / {totalPages || 1}
          </span>
        ) : data ? (
          <span>{d.noResultsYet}</span>
        ) : null}
      </div>

      {/* Results */}
      {data?.Items?.length ? (
        <div className="grid gap-4 md:grid-cols-2">
          {data.Items.map((it: BookItem) => (
            <BookCard key={it.Id} item={it} />
          ))}
        </div>
      ) : null}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="my-6 flex items-center justify-center gap-2">
          <button className="rounded-lg border px-3 py-2 disabled:opacity-50" disabled={page <= 1 || loading} onClick={() => runSearch(page - 1)}>
            Prev
          </button>
          <span className="text-sm text-stone-700">Page {page} / {totalPages}</span>
          <button className="rounded-lg border px-3 py-2 disabled:opacity-50" disabled={page >= totalPages || loading} onClick={() => runSearch(page + 1)}>
            Next
          </button>
        </div>
      )}
    </>
  );
}
