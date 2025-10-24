import React, { memo } from "react";
import Script from "next/script";
import Link from "next/link";
import FeatureCard from "@/app/BaseComponents/FeatureCard";
import { FaqItem, Feature } from "@/app/model/base.model";

const defaultFeatures: Feature[] = [
  { title: "Batch Upload", description: "Drag & drop nhiều ảnh cùng lúc. Xử lý song song, có tiến trình cho từng file." },
  { title: "English & Vietnamese", description: "Nhận dạng chính xác tiếng Anh & tiếng Việt, hỗ trợ ảnh trộn ngôn ngữ." },
  { title: "Download .TXT & ZIP", description: "Xuất từng kết quả .txt hoặc tải tất cả trong một file ZIP." },
  { title: "Free to Use", description: "Dùng miễn phí cho nhu cầu cơ bản, không cần đăng ký." },
  { title: "Privacy-First", description: "Xử lý an toàn, chỉ lưu dữ liệu đủ để hoàn tất chuyển đổi." },
  { title: "Tips for Accuracy", description: "Ảnh rõ nét, độ tương phản tốt, chữ thẳng, tránh mờ/nhiễu." },
];

const defaultFaqs: FaqItem[] = [
  {
    q: "What is Image to Text (OCR)?",
    a: "OCR chuyển văn bản trong ảnh thành text có thể chỉnh sửa. Tải ảnh/chụp màn hình để trích xuất ngay.",
  },
  { q: "Is the OCR service free?", a: "Có. Bạn có thể dùng miễn phí cho nhu cầu cơ bản, không cần đăng ký." },
  { q: "Which image formats are supported?", a: "Hỗ trợ JPG, PNG, WEBP; có thể tải lên nhiều ảnh một lần." },
  { q: "Does it support Vietnamese and English text?", a: "Có, hỗ trợ cả tiếng Việt và tiếng Anh. Ảnh trộn ngôn ngữ đa số vẫn hoạt động." },
  { q: "Can I download all results at once?", a: "Có. Tải từng file .txt hoặc xuất tất cả dưới dạng ZIP." },
  { q: "How can I improve OCR accuracy?", a: "Dùng ảnh rõ, tương phản tốt, để chữ thẳng, tránh nén quá mạnh hay bị nhòe." },
  { q: "Is my data private?", a: "Chúng tôi xử lý an toàn và chỉ lưu trữ khi cần để hoàn tất chuyển đổi. Xem Privacy Policy để biết thêm." },
];

function buildFaqLd(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((f) => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": { "@type": "Answer", "text": f.a },
    })),
  };
}

export function FeatureSectionOcr({
  features = defaultFeatures,
  faqs = defaultFaqs,
  ctaHref = "/ocr",
}: {
  features?: Feature[];
  faqs?: FaqItem[];
  ctaHref?: string;
}) {
  const faqLd = buildFaqLd(faqs);

  return (
    <>
      {/* FAQ structured data for rich results */}
      <Script
        id="ld-ocr-faq"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />

      {/* Hero */}
      <section className="mb-12 text-center">
        <h1 className="mb-4 text-4xl font-semibold text-stone-950">
          Image to Text (OCR) — Free Online Converter
        </h1>
        <p className="mx-auto my-0 text-lg max-w-[680px] text-stone-900/90">
          Extract editable text from images instantly. Upload multiple JPG, PNG, or WEBP files,
          review the results, then copy or download as <strong>.txt</strong>.
        </p>

        {/* CTA tăng CR */}
        <div className="mt-6">
          <Link
            href={ctaHref}
            className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-base font-medium bg-stone-900 text-white hover:bg-stone-800 focus:outline-none focus:ring-2 focus:ring-stone-400"
            aria-label="Upload images to start OCR"
          >
            Start OCR — Upload Images
          </Link>
        </div>
      </section>

      {/* Features: semantic list + grid */}
      <section aria-labelledby="features-heading" className="mb-16">
        <h2 id="features-heading" className="sr-only">Key features</h2>
        <ul className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <li key={i}>
              <FeatureCard title={f.title} description={f.description} />
            </li>
          ))}
        </ul>
      </section>

      {/* FAQ: details/summary để a11y tốt hơn */}
      <section
        className="mt-12 mb-24 max-w-6xl mx-auto px-4 text-stone-950"
        aria-labelledby="faq-heading"
      >
        <h2 id="faq-heading" className="text-2xl font-semibold mb-6 text-center">
          Frequently Asked Questions
        </h2>

        <div className="space-y-3">
          {faqs.map((f, i) => (
            <details
              key={i}
              className="rounded-xl border bg-stone-200 border-stone-400/10 p-4 open:bg-stone-100"
            >
              <summary className="cursor-pointer font-semibold text-stone-900">
                {f.q}
              </summary>
              <p className="text-sm text-neutral-700 mt-2">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}

/** Nếu dùng nhiều, cân nhắc React.memo cho FeatureCard để giảm re-render */
export default memo(FeatureSectionOcr);
