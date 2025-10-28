// app/books/page.tsx
import SearchClient from "./component/SearchClient";
import { BooksSearchResponse } from "../model/books.model";
import FeatureSection from "../BaseComponents/FeatureSectionBase";
import { booksFaq, booksFeatures } from "../content/books.content";

// type SearchParams = { [key: string]: string | string[] | undefined };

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

      <FeatureSection
        title="Free Online Book Search"
        subtitle={
          <>
            Search millions of books by <strong>title</strong>, <strong>author</strong>, or <strong>ISBN</strong>. 
            View detailed info, preview links, and save favorites — fast and free.
          </>
        }
        features={booksFeatures}
        faq={booksFaq}
        withJsonLd
        jsonLdId="ld-faq-books"
      />
    </main>
  );
}
