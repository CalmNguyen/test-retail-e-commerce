// app/[lang]/books/books.meta.ts
import type { I18nMetaInput } from "@/app/lib/meta-i18n";

export const booksMeta: I18nMetaInput = {
  path: "/books/", // giữ trailing slash nếu site bạn dùng trailingSlash
  title: {
    en: "Search Books Online | TTS For Free",
    vi: "Tìm Sách Trực Tuyến | TTS For Free",
  },
  description: {
    en: "Find and explore millions of books online by title, author, or ISBN. View details, preview official links — fast and free.",
    vi: "Tìm và khám phá hàng triệu đầu sách theo tiêu đề, tác giả hoặc ISBN. Xem chi tiết, xem trước liên kết chính thức — nhanh và miễn phí.",
  },
  keywords: {
    en: [
      "book search","find books online","search by title","search by author",
      "search by ISBN","online library","Google Books search","free book finder","read books online",
    ],
    vi: [
      "tìm sách","tìm sách online","tìm theo tiêu đề","tìm theo tác giả",
      "tìm theo ISBN","thư viện trực tuyến","Google Books","công cụ tìm sách miễn phí","đọc sách online",
    ],
  },
  ogTitle: {
    en: "Search Books Online | TTS For Free",
    vi: "Tìm Sách Trực Tuyến | TTS For Free",
  },
  ogDescription: {
    en: "Find and explore millions of books online by title, author, or ISBN. View details, preview official links — fast and free.",
    vi: "Tìm và khám phá hàng triệu đầu sách theo tiêu đề, tác giả hoặc ISBN. Xem chi tiết, xem trước liên kết chính thức — nhanh và miễn phí.",
  },
  twitterTitle: {
    en: "Search Books Online | TTS For Free",
    vi: "Tìm Sách Trực Tuyến | TTS For Free",
  },
  twitterDescription: {
    en: "Find books by title, author, or ISBN. View details, preview official links — fast and free.",
    vi: "Tìm sách theo tiêu đề, tác giả hoặc ISBN. Xem chi tiết, xem trước liên kết chính thức — nhanh và miễn phí.",
  },
  image: "https://ttsforfree.com/og/books-1200x630.jpg",
};
