// app/books/page.tsx
import type { Metadata } from "next";
import SearchClient from "./component/SearchClient";
import { BooksSearchResponse } from "../../model/books.model";
import FeatureSection from "../../BaseComponents/FeatureSectionBase";
import { booksFaq, booksFeatures } from "../content/books.content";
import { buildMetadata, Lang } from "@/app/lib/meta-i18n";
import { isLocale, Locale } from "@/app/lib/i18n";
import { booksMeta } from "./books.meta";
import Link from "next/link";
import { JSX } from "react";
import { ParamsLanguage } from "@/app/model/base.model";

export async function generateMetadata({ params }: { params: ParamsLanguage }) {
  const { lang } = await params;
  const current = isLocale(lang) ? lang : "en";
  return buildMetadata(booksMeta, current);
}
const dict: Record<Lang, {
  heroTitle: string;
  heroSubtitle: JSX.Element;
  intro: { h2: string; p: string };
  body: { p1: JSX.Element; p2: string; ctaPrefix: string; links: { tts: string; ocr: string; stt: string } };
  howto: { h2: string; steps: string[]; ldName: string };
}> = {
  en: {
    heroTitle: "Search Books Online",
    heroSubtitle: <>Find books by <strong>title</strong>, <strong>author</strong>, or <strong>ISBN</strong>. Preview details and open the official page in one click.</>,
    intro: {
      h2: "What is an Online Book Search?",
      p: "An online book search tool helps readers explore millions of books and find details such as authors, ratings, categories, preview links, and publishing information—without manually browsing store shelves.",
    },
    body: {
      p1: <>At <strong>TTS For Free</strong>, you can quickly search for books by <strong>title</strong>, <strong>author</strong>, or <strong>ISBN</strong>. We fetch data from trusted providers like Google Books to ensure accurate and up-to-date results.</>,
      p2: "This tool is ideal for students, teachers, researchers, and book lovers to discover new reading materials, preview descriptions, and access official purchase or library links.",
      ctaPrefix: "👉 Try our other tools:",
      links: { tts: "Text to Speech", ocr: "Image to Text (OCR)", stt: "Speech to Text" },
    },
    howto: {
      h2: "How to search for books online",
      steps: [
        "Enter a book title, author name, or ISBN into the search bar.",
        "Browse through results and open a book for more details.",
        "Click preview or purchase links to continue reading."
      ],
      ldName: "How to search books online",
    },
  },
  vi: {
    heroTitle: "Tìm Sách Trực Tuyến",
    heroSubtitle: <>Tìm sách theo <strong>tiêu đề</strong>, <strong>tác giả</strong> hoặc <strong>ISBN</strong>. Xem chi tiết và mở trang chính thức chỉ với một cú nhấp.</>,
    intro: {
      h2: "Công cụ tìm sách trực tuyến là gì?",
      p: "Công cụ tìm sách trực tuyến giúp bạn khám phá hàng triệu đầu sách và xem thông tin như tác giả, đánh giá, danh mục, liên kết xem trước và nhà xuất bản — không cần lục từng kệ sách.",
    },
    body: {
      p1: <>Tại <strong>TTS For Free</strong>, bạn có thể tìm sách nhanh theo <strong>tiêu đề</strong>, <strong>tác giả</strong> hoặc <strong>ISBN</strong>. Dữ liệu lấy từ nguồn uy tín như Google Books để bảo đảm chính xác và cập nhật.</>,
      p2: "Phù hợp cho học sinh, giáo viên, nhà nghiên cứu và người yêu sách muốn khám phá sách mới, xem mô tả và truy cập liên kết mua/chính thức.",
      ctaPrefix: "👉 Dùng thêm công cụ:",
      links: { tts: "Chuyển Văn Bản Thành Giọng Nói", ocr: "Ảnh sang Văn bản (OCR)", stt: "Nhận dạng giọng nói" },
    },
    howto: {
      h2: "Cách tìm sách trực tuyến",
      steps: [
        "Nhập tiêu đề sách, tên tác giả hoặc ISBN vào ô tìm kiếm.",
        "Duyệt kết quả và mở một đầu sách để xem chi tiết.",
        "Nhấn liên kết xem trước hoặc mua để đọc tiếp."
      ],
      ldName: "Cách tìm sách trực tuyến",
    },
  },
};

export default async function BooksPage({ params }: { params: ParamsLanguage }) {
  const { lang } = await params;
  const d = dict[lang] ?? dict.en;

  const q = "";
  let initialData: BooksSearchResponse | null = null;

  return (
    <main className="mx-auto max-w-6xl p-4 text-stone-950">
      <section className="mb-6 text-center">
        <h1 className="mb-3 text-3xl md:text-4xl font-semibold">{d.heroTitle}</h1>
        <p className="mx-auto max-w-[680px] text-stone-700">{d.heroSubtitle}</p>
      </section>

      <SearchClient initialQuery={q} initialData={initialData} lang={lang} />

      {/* About Books */}
      <section className="max-w-5xl mx-auto mt-20 px-4 mb-12">
        <div className="text-center mb-8">
          <h2 className="text-3xl sm:text-4xl font-semibold text-stone-950 mb-4">{d.intro.h2}</h2>
          <p className="text-lg text-stone-600 max-w-2xl mx-auto text-justify">{d.intro.p}</p>
        </div>

        <div className="space-y-6 text-stone-700 leading-relaxed text-justify">
          <p>{d.body.p1}</p>
          <p>{d.body.p2}</p>

          {/* Cross internal SEO links theo ngôn ngữ */}
          <p className="text-sm text-stone-600">
            {d.body.ctaPrefix}{" "}
            <Link href={lang === "en" ? "/" : "/vi/"} className="text-blue-600 underline">
              {d.body.links.tts}
            </Link>
            {", "}
            <Link href={lang === "en" ? "/ocr/" : "/vi/ocr/"} className="text-blue-600 underline">
              {d.body.links.ocr}
            </Link>
            {" "}
            {lang === "en" ? "and" : "và"}{" "}
            <Link href={lang === "en" ? "/speech-to-text/" : "/vi/speech-to-text/"} className="text-blue-600 underline">
              {d.body.links.stt}
            </Link>.
          </p>
        </div>
      </section>

      {/* HowTo */}
      <section className="mt-12 max-w-5xl mx-auto px-4 mb-10">
        <h2 className="text-2xl font-semibold mb-3 text-stone-900">{d.howto.h2}</h2>
        <ol className="list-decimal pl-6 space-y-2 text-stone-800">
          {d.howto.steps.map((s, i) => <li key={i}>{s}</li>)}
        </ol>
      </section>

      <FeatureSection
        title={d.heroTitle}
        subtitle={d.heroSubtitle}
        features={booksFeatures[lang]}
        faq={booksFaq[lang]}
        withJsonLd
        jsonLdId="ld-faq-books"
      />

      {/* HowTo JSON-LD i18n */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HowTo",
            name: d.howto.ldName,
            step: d.howto.steps.map(text => ({ "@type": "HowToStep", text })),
          }),
        }}
      />
    </main>
  );
}