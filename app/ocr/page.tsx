import FeatureSection from "../BaseComponents/FeatureSectionBase";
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
      <Ocr />
      {/* <FeatureSectionOcr/> */}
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

    </div>
  );
}
