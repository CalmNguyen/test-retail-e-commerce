"use client";

import { useRef } from "react";
import { BookItem } from "@/app/model/books.model";
import Modal from "./Modal";
import { logEvent } from "@/app/lib/ga";

type Props = {
  open: boolean;
  onClose: () => void;
  book: BookItem | null;
};

export default function BookModal({ open, onClose, book }: Props) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  if (!book) return null;

  const titleId = `dialog-title-${book.Id}`;

  return (
    <Modal
      open={open}
  onClose={onClose}
  titleId={titleId}
  initialFocusRef={closeBtnRef}   // ✅ auto-focus vào nút Close
  showCloseButton                 // ✅ có nút close ở góc
    >
      <div className="p-5 mt-8">
        <div className="flex gap-4">
          <img
            src={book.Thumbnail || "/images/book-placeholder.png"}
            alt={book.Title}
            className="h-36 w-24 rounded-md border object-cover"
            loading="lazy"
          />
          <div className="flex-1">
            <h3 id={titleId} className="text-xl font-semibold text-stone-900">
              {book.Title}
            </h3>
            <p className="text-sm text-stone-600">
              {book.Authors?.length ? book.Authors.join(", ") : "Unknown author"}
              {book.Language ? ` · ${book.Language.toUpperCase()}` : ""}
              {book.PageCount ? ` · ${book.PageCount} pages` : ""}
            </p>

            {/* badges */}
            <div className="mt-2 flex flex-wrap gap-2 text-xs">
              {book.Categories?.[0] && (
                <span className="rounded-full border px-2 py-0.5">{book.Categories[0]}</span>
              )}
              {book.EpubAvailable && <span className="rounded-full bg-stone-100 px-2 py-0.5">EPUB</span>}
              {book.PdfAvailable && <span className="rounded-full bg-stone-100 px-2 py-0.5">PDF</span>}
              {book.IsEbook && <span className="rounded-full bg-stone-100 px-2 py-0.5">eBook</span>}
              {book.TtsAllowed && <span className="rounded-full bg-stone-100 px-2 py-0.5">TTS allowed</span>}
              {book.Viewability && book.Viewability !== "NO_PAGES" && (
                <span className="rounded-full bg-stone-100 px-2 py-0.5">
                  {book.Viewability === "SAMPLE"
                    ? "Sample"
                    : book.Viewability === "PARTIAL"
                    ? "Partial"
                    : "Preview"}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* description scrollable */}
        {book.Description && (
          <div className="mt-4 max-h-90 overflow-auto pr-1">
            <p className="whitespace-pre-line text-sm text-stone-800">{book.Description}</p>
          </div>
        )}

        {/* actions */}
        <div className="mt-5 flex flex-wrap gap-2">
          {/* <Link
            href={`/books/${book.Id}`}
            className="rounded-lg border px-3 py-1.5 text-sm hover:bg-stone-50"
          >
            Details page
          </Link> */}
          {book.PreviewLink && (
            <a
              href={book.PreviewLink}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-stone-900 px-3 py-1.5 text-sm text-white hover:bg-stone-800"
              onClick={() =>{
                logEvent("click_preview_link", book.Title)
              }}
            >
              Preview
            </a>
          )}
          {book.BuyLink && (
            <a
              href={book.BuyLink}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border px-3 py-1.5 text-sm hover:bg-stone-50"
              onClick={() =>{
                logEvent("click_buy_link", book.Title)
              }}
            >
              Buy
            </a>
          )}

          <button
            ref={closeBtnRef}
            onClick={onClose}
            className="ml-auto rounded-lg border px-3 py-1.5 text-sm hover:bg-stone-50"
          >
            Close
          </button>
        </div>
      </div>
    </Modal>
  );
}
