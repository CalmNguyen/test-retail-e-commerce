"use client";

import React, { useState, memo } from "react";
import { BookItem } from "@/app/model/books.model";
import BookModal from "./BookModal";
import { logEvent } from "@/app/lib/ga";

function _BookCard({ item }: { item: BookItem }) {
    const [open, setOpen] = useState(false);
    const desc = item.Description || "";
    const isLong = desc.length > 180;
    const [expanded, setExpanded] = useState(false);
    const isFree = ["FREE", "FREE_EBOOK", "NOT_FOR_SALE"].includes((item.Saleability || "").toUpperCase());

    return (
        <>
            <div className="rounded-2xl border bg-white/60 p-4 hover:shadow-md transition">
                <div className="flex gap-4">
                    <img
                        src={item.Thumbnail || "/images/book-placeholder.png"}
                        alt={item.Title}
                        className="w-20 h-28 object-cover rounded-md border"
                        loading="lazy"
                    />
                    <div className="flex-1">
                        <div className="flex items-center justify-between gap-3 min-w-0">
                            {/* Title co giãn, không tràn */}
                            <h3 className="font-semibold text-stone-900 line-clamp-2 flex-1 min-w-0">
                                {item.Title}
                            </h3>

                            {/* Badge + View Full giữ kích thước cố định */}
                            <div className="flex items-center gap-2 shrink-0">
                                <span
                                    className={`text-[10px] font-semibold px-2 py-[2px] rounded-md whitespace-nowrap shadow-sm ${isFree ? "bg-green-600 text-white" : "bg-amber-500 text-white"
                                        }`}
                                >
                                    {isFree ? "FREE" : "PAID"}
                                </span>

                                <button
                                    onClick={() => {
                                        setOpen(true);
                                        logEvent("book_view_full", `book_id:${item.Id}`, `View full details for ${item.Title}`);
                                    }}
                                    className="text-xs px-2 py-1 rounded-md border hover:bg-stone-50 whitespace-nowrap"
                                    aria-label={`Open details for ${item.Title}`}
                                >
                                    View full
                                </button>
                            </div>
                        </div>


                        <p className="text-sm text-stone-600">
                            {item.Authors?.length ? item.Authors.join(", ") : "Unknown author"}
                            {item.Language ? ` · ${item.Language.toUpperCase()}` : ""}
                            {item.PageCount ? ` · ${item.PageCount} pages` : ""}
                        </p>

                        {desc && (
                            <>
                                <p className={`mt-2 text-sm text-stone-700 ${expanded ? "" : "line-clamp-3"}`} id={`desc-${item.Id}`}>
                                    {desc}
                                </p>
                                {/* {isLong && (
                  <button
                    type="button"
                    aria-controls={`desc-${item.Id}`}
                    aria-expanded={expanded}
                    onClick={() => setExpanded((v) => !v)}
                    className="mt-1 text-xs font-medium text-stone-700 underline underline-offset-2 hover:text-stone-900"
                  >
                    {expanded ? "Show less" : "Read more"}
                  </button>
                )} */}
                            </>
                        )}
                    </div>
                </div>
            </div>

            {/* Popup */}
            <BookModal open={open} onClose={() => setOpen(false)} book={item} />
        </>
    );
}

export default memo(_BookCard);
