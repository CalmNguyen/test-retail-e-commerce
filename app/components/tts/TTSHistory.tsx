"use client";

import { Pagination } from "@/app/BaseComponents/Pagination";
import { secureAxiosRequestClient } from "@/app/utils/secureAxiosRequest.client";
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";

// Simple fetcher
async function getJson<T>(url: string): Promise<T> {
  const res = await fetch(url, { credentials: "include" });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export type TtsRequestResponse = {
  Id: number;
  Text: string;
  Voice: string;
  FilePath: string;
  StatusId: number;
  CreatedDate: string;
  ModifiedDate?: string | null;
};

export type ApiResModel<T> = {
  Id: number; // ResultID
  Message?: string;
  Data: T;
  TotalRows?: number;
  Page?: number;
  PageSize?: number;
  TotalPages?: number;
};

// ---- Component ----
export default function TTSHistory({
  hostUrl = "",
  pageSizeDefault = 10,
}: {
  hostUrl?: string; // e.g. "https://ttsforfree.com"
  pageSizeDefault?: number;
}) {
  // Date range: default last 7 days
  const todayIso = useMemo(() => new Date().toISOString().slice(0, 10), []);
  const sevenDaysAgoIso = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() - 7);
    return d.toISOString().slice(0, 10);
  }, []);

  const [fromDate, setFromDate] = useState(sevenDaysAgoIso);
  const [toDate, setToDate] = useState(todayIso);

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(pageSizeDefault);

  // Data state
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [items, setItems] = useState<TtsRequestResponse[]>([]);
  const [totalRows, setTotalRows] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const apiUrl = useMemo(() => {
    const url = new URL("/api/tts/GetHistory", hostUrl || window.location.origin);
    url.searchParams.set("fromDate", fromDate);
    url.searchParams.set("toDate", toDate);
    url.searchParams.set("page", String(page));
    url.searchParams.set("pageSize", String(pageSize));
    return url.toString();
  }, [hostUrl, fromDate, toDate, page, pageSize]);

  const fetchPage = useCallback(async () => {
    setItems([]);
    setLoading(true);
    setError(null);
    try {
      const res: any = (await secureAxiosRequestClient(`${hostUrl}/api/tts/GetHistory?page=${page}&pagesize=${pageSize}&fromdate=${fromDate}&todate=${toDate}`))?.data;
      if (res.Id !== 1) throw new Error(res.Message || "Failed to fetch");
      setItems(res.Data || []);
      setTotalRows(res.TotalRows || 0);
      setTotalPages(Math.ceil((res.TotalRows || 0) / (pageSize || 1)));
    } catch (err: any) {
      setError(err?.message || String(err));
    } finally {
      setLoading(false);
    }
  }, [apiUrl]);

  useEffect(() => {
    fetchPage();
  }, [page]);

  // When date changes, reset to page 1
  useEffect(() => {
    setPage(1);
  }, [fromDate, toDate, pageSize]);

  // Audio handling
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [currentlyPlayingId, setCurrentlyPlayingId] = useState<number | null>(null);
  const [audioEl, setAudioEl] = useState<HTMLAudioElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  useEffect(() => {
    if (audioRef.current && audioUrl) {
      // Đặt src mới và gọi play
      audioRef.current.load();
    }
  }, [audioUrl]);
  useEffect(() => {
    return () => {
      if (audioEl) {
        audioEl.pause();
        audioEl.src = "";
      }
    };
  }, [audioEl]);


  const handlePlayAndDownload = useCallback(
    async (
      e: React.MouseEvent<HTMLButtonElement> | null,
      filePath: string,
      id: number
    ) => {
      const url = `${hostUrl || ""}/api/tts/streamFile?filename=${encodeURIComponent(filePath)}`;
      setAudioUrl(url);
      setCurrentlyPlayingId(id);

      const el = new Audio(url);
      setAudioEl(el);
      try {
        // await el.play(); // uncomment if you want to autoplay (may require user gesture)
        // console.log("Audio is playing.");
      } catch (err) {
        console.error("Error playing audio:", err);
      }
    },
    [hostUrl]
  );

  const handleDownload = useCallback((filePath: string) => {
    const url = `${hostUrl || ""}/api/tts/streamFile?filename=${encodeURIComponent(filePath)}`;
    const a = document.createElement("a");
    a.href = url;
    a.download = filePath; // let browser decide filename
    document.body.appendChild(a);
    a.click();
    a.remove();
  }, [hostUrl]);

  // UI helpers
  const onSubmitFilter = (e: React.FormEvent) => {
    e.preventDefault();
    fetchPage();
  };

  const canPrev = page > 1;
  const canNext = page < totalPages;
  function statusBadge(statusId: number) {
    // map status to styles
    if (statusId === 200) return { label: "Done", cls: "bg-emerald-50 text-emerald-700 border-emerald-200" };
    if (statusId === 100) return { label: "Pending", cls: "bg-amber-50 text-amber-700 border-amber-200" };
    return { label: String(statusId), cls: "bg-gray-50 text-gray-700 border-gray-200" };
  }
  function formatDateToDDMMM(CreatedDate: string) {
    return new Date(CreatedDate).toLocaleString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      day: "2-digit",
      month: "short", // Jan, Feb, Mar...
      year: "2-digit",
    });
  }
  return (
    <div className="mx-auto max-w-6xl p-4 text-black">
      {/* Header */}
      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">My TTS History (Login to using this feature)</h2>
          <p className="text-sm text-gray-500">Review, play and download your generated audios.</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          {loading ? <span className="animate-pulse">Loading…</span> : error ? <span className="text-red-600">{error}</span> : <span>Total: <b>{totalRows}</b> items</span>}
        </div>
      </div>

      {/* Filters Card */}
      <form
        onSubmit={onSubmitFilter}
        className="mb-5 rounded-2xl border bg-white p-5 shadow-sm"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-6">
          {/* From date */}
          <div className="sm:col-span-2">
            <label
              htmlFor="fromDate"
              className="mb-1 block text-sm font-semibold text-gray-700"
            >
              From
            </label>
            <div className="relative">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M8 7V3m8 4V3m-9 8h10m-9 8h8a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2z"
                  />
                </svg>
              </span>
              <input
                id="fromDate"
                type="date"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
                className="w-full rounded-xl border border-gray-300 bg-white pl-10 pr-3 py-2.5 text-sm text-gray-800 shadow-sm outline-none transition focus:border-gray-400 focus:ring-2 focus:ring-black/10"
              />
            </div>
          </div>

          {/* To date */}
          <div className="sm:col-span-2">
            <label
              htmlFor="toDate"
              className="mb-1 block text-sm font-semibold text-gray-700"
            >
              To
            </label>
            <div className="relative">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M8 7V3m8 4V3m-9 8h10m-9 8h8a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2z"
                  />
                </svg>
              </span>
              <input
                id="toDate"
                type="date"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
                className="w-full rounded-xl border border-gray-300 bg-white pl-10 pr-3 py-2.5 text-sm text-gray-800 shadow-sm outline-none transition focus:border-gray-400 focus:ring-2 focus:ring-black/10"
              />
            </div>
          </div>

          {/* Page size */}
          <div className="sm:col-span-1">
            <label
              htmlFor="pageSize"
              className="mb-1 block text-sm font-semibold text-gray-700"
            >
              Page size
            </label>
            <select
              id="pageSize"
              value={pageSize}
              onChange={(e) => setPageSize(Number(e.target.value))}
              className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-800 shadow-sm outline-none transition focus:border-gray-400 focus:ring-2 focus:ring-black/10"
            >
              {[10, 20, 50, 100].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </div>

          {/* Apply button */}
          <div className="flex items-end sm:col-span-1">
            <button
              type="submit"
              className="w-full rounded-xl bg-black px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-neutral-800 active:scale-[0.98]"
            >
              Apply
            </button>
          </div>
        </div>

        {/* Reset button (mobile only) */}
        <div className="mt-3 sm:hidden">
          <button
            type="button"
            onClick={() => {
              setFromDate(sevenDaysAgoIso);
              setToDate(todayIso);
              setPage(1);
            }}
            className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50"
          >
            Reset last 7 days
          </button>
        </div>
      </form>

      <div className="flex flex-col gap-4 my-4 w-full max-w-full overflow-hidden">
        {audioUrl && (
          <audio
            ref={audioRef}
            src={audioUrl}
            controls
            className="w-full max-w-full"
          />
        )}
      </div>
      {/* Desktop Table */}
      <div className="hidden overflow-hidden rounded-2xl border bg-white shadow-sm md:block">
        <div className="max-h-[70vh] overflow-auto">
          <table className="w-full text-sm">
            <thead className="sticky top-0 z-10 bg-gray-50/90 backdrop-blur">
              <tr>
                <th className="p-3 text-left font-medium">Order</th>
                <th className="p-3 text-left font-medium">Time</th>
                <th className="p-3 text-left font-medium">Voice</th>
                <th className="p-3 text-left font-medium">Text</th>
                <th className="p-3 text-left font-medium">Status</th>
                <th className="p-3 text-left font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading && Array.from({ length: 6 }).map((_, i) => (
                <tr key={`sk-${i}`} className="border-t">
                  <td className="p-3"><div className="h-3 w-28 animate-pulse rounded bg-gray-100" /></td>
                  <td className="p-3"><div className="h-3 w-28 animate-pulse rounded bg-gray-100" /></td>
                  <td className="p-3"><div className="h-3 w-24 animate-pulse rounded bg-gray-100" /></td>
                  <td className="p-3"><div className="h-3 w-64 animate-pulse rounded bg-gray-100" /></td>
                  <td className="p-3"><div className="h-3 w-20 animate-pulse rounded bg-gray-100" /></td>
                  <td className="p-3"><div className="h-8 w-24 animate-pulse rounded bg-gray-100" /></td>
                </tr>
              ))}

              {!loading && items.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-gray-500">No items</td>
                </tr>
              )}

              {items.map((r, index) => {
                const badge = statusBadge(r.StatusId);
                return (
                  <tr key={r.Id} className="border-t">
                    <td className="p-3 align-top whitespace-nowrap">{index + 1 + ((page - 1) * 10)}</td>
                    <td className="p-3 align-top whitespace-nowrap">{formatDateToDDMMM(r.CreatedDate)}</td>
                    <td className="p-3 align-top">
                      <span className="rounded-full bg-gray-100 px-2 py-1 text-xs">{r.Voice}</span>
                    </td>
                    <td className="p-3 align-top max-w-[36ch] truncate" title={r.Text}>{r.Text}</td>
                    <td className="p-3 align-top">
                      <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs ${badge.cls}`}>{badge.label}</span>
                    </td>
                    <td className="p-3 align-top">
                      <div className="flex gap-2">
                        {/* Play button - xanh */}
                        <button
                          className="rounded-xl border border-green-500 text-green-600 px-1.5 py-1.5 hover:bg-green-50 transition-colors"
                          onClick={(e) => handlePlayAndDownload(e, r.FilePath, r.Id)}
                        >
                          🎧 Play
                        </button>

                        {/* Download button - đỏ, mở link trong tab mới */}
                        <button
                          className="rounded-xl border border-red-500 text-red-600 px-1.5 py-1.5 hover:bg-red-50 transition-colors"
                          onClick={() => {
                            const url = `${hostUrl}/api/tts/streamFile?filename=${encodeURIComponent(r.FilePath)}`;
                            window.open(url, "_blank"); // 👈 mở tab mới
                          }}
                        >
                          📥 Download
                        </button>

                        {audioUrl && currentlyPlayingId === r.Id && (
                          <audio controls className="hidden" src={audioUrl} />
                        )}
                      </div>

                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Cards */}
      <div className="grid gap-3 md:hidden">
        {loading && Array.from({ length: 4 }).map((_, i) => (
          <div key={`skm-${i}`} className="rounded-2xl border bg-white p-4 shadow-sm">
            <div className="mb-2 h-4 w-1/2 animate-pulse rounded bg-gray-100" />
            <div className="mb-2 h-3 w-3/4 animate-pulse rounded bg-gray-100" />
            <div className="h-3 w-2/3 animate-pulse rounded bg-gray-100" />
          </div>
        ))}

        {!loading && items.length === 0 && (
          <div className="rounded-2xl border bg-white p-6 text-center text-gray-500 shadow-sm">No items</div>
        )}

        {items.map((r) => {
          const badge = statusBadge(r.StatusId);
          return (
            <div key={r.Id} className="rounded-2xl border bg-white p-4 shadow-sm">
              <div className="mb-2 flex items-center justify-between gap-3">
                <div className="text-sm text-gray-500">{formatDateToDDMMM(r.CreatedDate)}</div>
                <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs ${badge.cls}`}>{badge.label}</span>
              </div>
              <div className="mb-2">
                <span className="rounded-full bg-gray-100 px-2 py-1 text-[11px]">{r.Voice}</span>
              </div>
              <div className="mb-2 text-sm text-gray-700 line-clamp-3" title={r.Text}>{r.Text}</div>
              <div className="flex gap-2">
                {/* Nút Play màu xanh */}
                <button
                  className="flex-1 rounded-xl border border-green-500 text-green-600 px-3 py-2 text-sm font-medium hover:bg-green-50 transition-colors"
                  onClick={(e) => handlePlayAndDownload(e, r.FilePath, r.Id)}
                >
                  🎧 Play
                </button>

                {/* Nút Download màu đỏ */}
                <button
                  className="flex-1 rounded-xl border border-red-500 text-red-600 px-3 py-2 text-sm font-medium hover:bg-red-50 transition-colors"
                  onClick={() => {
                    const url = `${hostUrl}/api/tts/streamFile?filename=${encodeURIComponent(r.FilePath)}`;
                    window.open(url, "_blank"); // 👈 mở tab mới thay vì tải trực tiếp
                  }}
                >
                  📥 Download
                </button>
              </div>

              {audioUrl && currentlyPlayingId === r.Id && (<audio controls className="mt-3 w-full" src={audioUrl} />)}
            </div>
          );
        })}
      </div>
      <div className="mt-4 items-end flex justify-center ">
        <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
      </div>
      {/* Pagination */}
      {/* <div className="mt-4 flex flex-col items-center justify-between gap-3 sm:flex-row">
        <div className="text-sm text-gray-600">Page <b>{page}</b> / {Math.max(totalPages, 1)}</div>
        <div className="flex items-center gap-2">
          <button className="rounded-xl border px-3 py-1.5 disabled:opacity-50" disabled={!canPrev || loading} onClick={() => canPrev && setPage((p) => p - 1)}>Prev</button>
          <button className="rounded-xl border px-3 py-1.5 disabled:opacity-50" disabled={!canNext || loading} onClick={() => canNext && setPage((p) => p + 1)}>Next</button>
        </div>
      </div> */}
    </div>
  );
}
