import Script from "next/script";
import FeatureSection from "../../BaseComponents/FeatureSectionBase";
import { ocrFaq, ocrFeatures } from "../content/ocr.content";
import { FeatureSectionOcr } from "./components/FeatureSectionOcr";
import Ocr from "./components/Index";
type UploadedImage = {
  url: string;
  [key: string]: any;
};
export const metadata = {
  title: "Free Image to Text Converter (OCR) | TTSForFree",
  description:
    "Convert images to editable text online using AI OCR. Supports JPG, PNG, and WEBP. Extract English and Vietnamese text instantly — 100% free.",
  alternates: {
    canonical: "https://ttsforfree.com/ocr",
  },
  openGraph: {
    title: "Free Online Image to Text (OCR) Converter | TTSForFree",
    description:
      "Extract text from images instantly. Upload photos or screenshots and get editable text. Supports English & Vietnamese.",
    url: "https://ttsforfree.com/ocr",
    siteName: "TTSForFree",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Image to Text Converter (OCR) | TTSForFree",
    description:
      "AI-powered OCR tool to extract text from images online. Fast, accurate, and free.",
  },
  keywords: [
    "image to text",
    "OCR online",
    "extract text from images",
    "free OCR",
    "image text converter",
    "photo to text",
    "scan text online",
    "AI OCR tool",
    "text recognition",
    "TTSForFree OCR",
  ],
};
export default function Index() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 text-black">

      {/* Hero */}
      <section className="text-center">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 bg-clip-text text-transparent">
            Extract text from images instantly
          </span>
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-muted-foreground sm:text-base">
          Drag & drop multiple images or click to upload. Supports JPG, PNG, and WebP.
        </p>
      </section>

      {/* OCR TOOL */}
      <Ocr />

      {/* ✅ NEW: About OCR Section */}
      <section className="max-w-4xl mx-auto mt-20 px-4 mb-12">
        <h2 className="text-3xl sm:text-4xl font-semibold text-center text-stone-950 mb-6">
          What is OCR (Image to Text)?
        </h2>
        <p className="text-lg text-stone-600 max-w-2xl mx-auto text-justify">
          OCR (Optical Character Recognition) is an AI technology that detects text inside
          images and converts it into editable, searchable digital text. It helps you save
          time by eliminating manual typing for scanned documents, screenshots, notes,
          printed files, and more.
        </p>

        <div className="space-y-6 text-stone-700 leading-relaxed mt-6 text-justify">
          <p>
            Our free online OCR tool supports <strong>JPG, PNG, WEBP</strong>, and allows
            batch uploads for speed and convenience. You can download extracted text as
            <strong> .TXT</strong> or export all results in a <strong>single ZIP</strong>.
          </p>
          <p>
            This is ideal for students, office workers, teachers, researchers, or content
            creators who need fast and reliable text recognition.
          </p>

          <p className="text-sm text-stone-600">
            👉 Try more tools on TTSForFree:{" "}
            <a href="/tts" className="text-blue-600 underline">Text to Speech</a>
            {" "} & {" "}
            <a href="/speech-to-text" className="text-blue-600 underline">Speech to Text</a>.
          </p>
        </div>
      </section>

      {/* ✅ NEW: How-To Section + JSON-LD */}
      <section className="mt-16 max-w-3xl mx-auto px-4 mb-8">
        <h2 className="text-2xl font-semibold mb-4 text-stone-900">How to extract text from images</h2>
        <ol className="list-decimal pl-6 space-y-2 text-stone-800">
          <li>Upload or drag & drop your images into the OCR area.</li>
          <li>Wait while the AI scans and detects text.</li>
          <li>Download or copy your extracted text instantly.</li>
        </ol>
      </section>

      {/* Existing Section */}
      <FeatureSection
        title="Image to Text (OCR) — Free Online Converter"
        subtitle={
          <>
            Extract editable text from images instantly. Upload multiple JPG, PNG or WEBP files,
            review the results, then copy or download as <strong>.txt</strong>.
          </>
        }
        features={ocrFeatures}
        faq={ocrFaq}
        withJsonLd
        jsonLdId="faq-ocr"
      />

      <Script
        id="howto-ocr"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HowTo",
            name: "How to extract text from images online",
            step: [
              { "@type": "HowToStep", text: "Upload your images." },
              { "@type": "HowToStep", text: "AI scans and extracts the text." },
              { "@type": "HowToStep", text: "Copy or download the text instantly." }
            ]
          }),
        }}
      />

    </div>
  );
}