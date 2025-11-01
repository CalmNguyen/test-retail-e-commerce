// app/books/page.tsx
import type { Metadata } from "next";
import SearchClient from "./component/SearchClient";
import { BooksSearchResponse } from "../../model/books.model";
import FeatureSection from "../../BaseComponents/FeatureSectionBase";
import { booksFaq, booksFeatures } from "../content/books.content";

export const metadata: Metadata = {
  title: "Search Books Online | TTS For Free",
  description:
    "Find and explore millions of books online by title, author, or ISBN. View details, preview official links — fast and free.",
  keywords: [
    "book search",
    "find books online",
    "search by title",
    "search by author",
    "search by ISBN",
    "online library",
    "Google Books search",
    "free book finder",
    "read books online",
  ],
  alternates: {
    canonical: "https://ttsforfree.com/books/",
    languages: {
      en: "https://ttsforfree.com/books/",
      vi: "https://ttsforfree.com/vi/books/",
    },
  },
  openGraph: {
    title: "Search Books Online | TTS For Free",
    description:
      "Find and explore millions of books online by title, author, or ISBN. View details, preview official links — fast and free.",
    url: "https://ttsforfree.com/books/",
    siteName: "TTS For Free",
    type: "website",
    images: [
      {
        url: "https://ttsforfree.com/og/books-1200x630.jpg",
        width: 1200,
        height: 630,
        alt: "Search Books Online",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Search Books Online | TTS For Free",
    description:
      "Find books by title, author, or ISBN. View details, preview official links — fast and free.",
    images: ["https://ttsforfree.com/og/books-1200x630.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  category: "technology",
};

export default function BooksPage() {
  const q = "";
  let initialData: BooksSearchResponse | null = null;

  return (
    <main className="mx-auto max-w-6xl p-4 text-stone-950">
      <section className="mb-6 text-center">
        <h1 className="mb-3 text-3xl md:text-4xl font-semibold">Search Books Online</h1>
        <p className="mx-auto max-w-[680px] text-stone-700">
          Find books by title, author, or ISBN. Preview details and open the official page in one click.
        </p>
      </section>

      <SearchClient initialQuery={q} initialData={initialData} />

      {/* ✅ NEW: About Books Section */}
      <section className="max-w-5xl mx-auto mt-20 px-4 mb-12">
        <div className="text-center mb-8">
          <h2 className="text-3xl sm:text-4xl font-semibold text-stone-950 mb-4">
            What is an Online Book Search?
          </h2>
          <p className="text-lg text-stone-600 max-w-2xl mx-auto text-justify">
            An online book search tool helps readers explore millions of books and find details such as
            authors, ratings, categories, preview links, and publishing information—without needing to browse manually through store shelves.
          </p>
        </div>

        <div className="space-y-6 text-stone-700 leading-relaxed text-justify">
          <p>
            At <strong>TTSForFree.com</strong>, you can quickly search for books by{" "}
            <strong>title</strong>, <strong>author</strong>, or <strong>ISBN</strong>.
            We fetch data from trusted providers like Google Books to ensure accurate and up-to-date results.
          </p>
          <p>
            This tool is ideal for students, teachers, researchers, and book lovers who want to discover
            new reading materials, preview descriptions, and access official purchase or library links.
          </p>

          {/* Cross internal SEO links */}
          <p className="text-sm text-stone-600">
            👉 Try our other tools:{" "}
            <a href="/tts" className="text-blue-600 underline">Text to Speech</a>,{" "}
            <a href="/ocr" className="text-blue-600 underline">Image to Text</a>, and{" "}
            <a href="/speech-to-text" className="text-blue-600 underline">Speech to Text</a>.
          </p>
        </div>
      </section>

      {/* ✅ NEW: HowTo Search Section */}
      <section className="mt-12 max-w-5xl mx-auto px-4 mb-10">
        <h2 className="text-2xl font-semibold mb-3 text-stone-900">
          How to search for books online
        </h2>
        <ol className="list-decimal pl-6 space-y-2 text-stone-800">
          <li>Enter a book title, author name, or ISBN into the search bar.</li>
          <li>Browse through results and open a book for more details.</li>
          <li>Click preview or purchase links to continue reading.</li>
        </ol>
      </section>
      <FeatureSection
        title="Free Online Book Search"
        subtitle={
          <>
            Search millions of books by <strong>title</strong>, <strong>author</strong>, or <strong>ISBN</strong>.{" "}
            View detailed info, preview links, and save favorites — fast and free.
          </>
        }
        features={booksFeatures}
        faq={booksFaq}
        withJsonLd
        jsonLdId="ld-faq-books"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HowTo",
            name: "How to search books online",
            step: [
              {
                "@type": "HowToStep",
                text: "Enter a book title, author name, or ISBN into the search bar."
              },
              {
                "@type": "HowToStep",
                text: "Browse results and choose a book to view more details."
              },
              {
                "@type": "HowToStep",
                text: "Follow preview or purchase links for full access."
              }
            ]
          }),
        }}
      />
    </main>
  );
}
