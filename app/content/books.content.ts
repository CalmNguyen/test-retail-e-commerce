import { Feature, FaqItem } from "@/app/model/base.model";

export const booksFeatures: Feature[] = [
  {
    title: "Search Millions of Books",
    description:
      "Instantly browse book data from trusted sources including Google Books API.",
  },
  {
    title: "ISBN & Keyword Search",
    description:
      "Search by title, author, ISBN, or keywords to find exactly what you're looking for.",
  },
  {
    title: "Detailed Book Information",
    description:
      "View descriptions, authors, categories, publication details, ratings, and more.",
  },
  {
    title: "Preview & External Links",
    description:
      "Quickly check book previews or open the official store/library link in one click.",
  },
  {
    title: "Add to Favorite Lists",
    description:
      "Bookmark books you love to review later — synced when logged in.",
  },
  {
    title: "Free & Easy to Use",
    description:
      "No sign-up required for basic search. Perfect for students, readers, and researchers.",
  },
];

export const booksFaq: FaqItem[] = [
  {
    q: "How does the book search feature work?",
    a: "Enter any title, author, or ISBN and we’ll fetch accurate book data using the Google Books API.",
  },
  {
    q: "Do I need an account to search for books?",
    a: "No. You can search without logging in. Login unlocks bookmark and reading list features.",
  },
  {
    q: "Can I preview books before reading?",
    a: "Yes. Many books offer preview pages or provide a link to view additional details.",
  },
  {
    q: "Can I add books to a personal reading list?",
    a: "Yes. When logged in, you can save and organize books you want to read later.",
  },
  {
    q: "Is the book database up to date?",
    a: "Yes. Data is always fresh because it syncs directly from the Google Books platform.",
  },
  {
    q: "Can I download or read full books here?",
    a: "We do not host full book files. When available, we link to official reading sources.",
  },
  {
    q: "Is this service free?",
    a: "Yes. Book search and preview access are completely free to use.",
  },
];
