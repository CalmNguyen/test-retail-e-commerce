import React from "react";
import Script from "next/script";

interface FeatureCardProps {
  title: string;
  description: string;
}

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is Image to Text (OCR)?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "OCR (Optical Character Recognition) converts text inside images into editable text. Upload photos, scans, or screenshots and get plain text output."
      }
    },
    {
      "@type": "Question",
      "name": "Is the OCR service free?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. You can extract text from images for free without sign-up for basic usage."
      }
    },
    {
      "@type": "Question",
      "name": "Which image formats are supported?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "JPG, PNG, and WEBP are supported. You can upload multiple images at once."
      }
    },
    {
      "@type": "Question",
      "name": "Does it support Vietnamese and English text?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. OCR supports both English and Vietnamese. Mixed-language images also work in most cases."
      }
    },
    {
      "@type": "Question",
      "name": "Can I download all results at once?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. After processing, you can download each result as .txt or export all results together as a ZIP."
      }
    },
    {
      "@type": "Question",
      "name": "How can I improve OCR accuracy?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Use clear, high-resolution images with good contrast. Crop out backgrounds, keep text upright, and avoid heavy compression."
      }
    },
    {
      "@type": "Question",
      "name": "Is my data private?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Images and extracted text are processed securely and retained only as needed to complete the conversion. See our Privacy Policy for details."
      }
    }
  ]
};

function FeatureCard({ title, description }: FeatureCardProps) {
  return (
    <article className="p-8 rounded-2xl border bg-stone-200 border-stone-400/10 text-stone-950">
      <h3 className="mb-3 text-lg font-semibold">{title}</h3>
      <p className="text-base text-stone-600">{description}</p>
    </article>
  );
}

export function FeatureSectionOcr() {
  return (
    <>
      {/* FAQ structured data for rich results */}
      <Script
        id="ld-ocr-faq"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />

      <section className="mb-24 text-center">
        <h1 className="mb-6 text-4xl font-semibold text-stone-950">
          Image to Text (OCR) — Free Online Converter
        </h1>
        <p className="mx-auto my-0 text-lg max-w-[680px] text-stone-900/90">
          Extract editable text from images instantly. Upload multiple JPG, PNG, or WEBP files,
          review the results, then copy or download as <strong>.txt</strong>.
        </p>
      </section>

      <div className="grid gap-8 mb-16 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        <FeatureCard
          title="Batch Upload"
          description="Drag & drop many images at once. Process them in parallel with clear progress for each file."
        />
        <FeatureCard
          title="English & Vietnamese"
          description="Accurate OCR for English and Vietnamese. Works with mixed-language screenshots in most cases."
        />
        <FeatureCard
          title="Download .TXT & ZIP"
          description="Export each result as a .txt file or download all extracted text together as a ZIP archive."
        />
        <FeatureCard
          title="Free to Use"
          description="Convert images to text online for free. No sign-up required for basic usage."
        />
        <FeatureCard
          title="Privacy-First"
          description="Files are processed securely and retained only as needed for conversion."
        />
        <FeatureCard
          title="Tips for Accuracy"
          description="Use sharp, high-contrast images, keep text upright, and avoid heavy compression or blur."
        />
      </div>

      <section className="mt-12 mb-24 max-w-6xl mx-auto px-4 text-stone-950">
        <h2 className="text-2xl font-semibold mb-6 text-center">Frequently Asked Questions</h2>

        <div className="space-y-6">
          <div>
            <h3 className="font-semibold">What is Image to Text (OCR)?</h3>
            <p className="text-sm text-neutral-700 mt-1">
              OCR converts text inside images into editable text. Upload photos, scans, or screenshots to extract content instantly.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">Which formats are supported?</h3>
            <p className="text-sm text-neutral-700 mt-1">
              JPG, PNG, and WEBP. You can upload multiple images in one go.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">Does it support Vietnamese?</h3>
            <p className="text-sm text-neutral-700 mt-1">
              Yes, both Vietnamese and English are supported. For best results, use clear images with proper spacing.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">How do I download all results?</h3>
            <p className="text-sm text-neutral-700 mt-1">
              After processing, use “Download .txt” per item or “Download all” to export a ZIP of all texts.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">How can I improve accuracy?</h3>
            <p className="text-sm text-neutral-700 mt-1">
              Increase resolution, keep text upright, crop extra background, and avoid motion blur or low-light photos.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">Is it free?</h3>
            <p className="text-sm text-neutral-700 mt-1">
              Yes. Basic OCR is free with no account required.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">Is my data private?</h3>
            <p className="text-sm text-neutral-700 mt-1">
              We process files securely and retain them only as necessary to complete the conversion. See our Privacy Policy for details.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
