import Script from "next/script";
import FeatureSection from "../../BaseComponents/FeatureSectionBase";
import { ocrFaq, ocrFeatures } from "../content/ocr.content";
import Ocr from "./components/Index";
import { buildMetadata, Lang } from "@/app/lib/meta-i18n";
import { isLocale, Locale } from "@/app/lib/i18n";
import { Metadata } from "next";
import { ocrMeta } from "./ocr.meta";
import Link from "next/link";
import { JSX } from "react";
import { ParamsLanguage } from "@/app/model/base.model";
type UploadedImage = {
  url: string;
  [key: string]: any;
};
export async function generateMetadata({ params }: { params: ParamsLanguage }) {
  const { lang } = await params;
  const current = isLocale(lang) ? lang : "en";
  return buildMetadata(ocrMeta, current);
}
const dict: Record<Lang, {
  heroTitleHtml: string;
  heroSubtitle: string;
  about: {
    h2: string; p1: string; p2: string; p3: JSX.Element;
    ctaPrefix: string; links: { tts: string; stt: string };
  };
  howto: { h2: string; steps: string[]; ldName: string };
  fs: { title: string; subtitle: JSX.Element };
}> = {
  en: {
    heroTitleHtml:
      'Extract text from <strong>images</strong> instantly',
    heroSubtitle:
      "Drag & drop multiple images or click to upload. Supports JPG, PNG, and WEBP.",
    about: {
      h2: "What is OCR (Image to Text)?",
      p1: "OCR (Optical Character Recognition) is an AI technology that detects text inside images and converts it into editable, searchable digital text. It saves time by eliminating manual typing for scanned documents, screenshots, notes, printed files, and more.",
      p2: "Our free online OCR tool supports JPG, PNG, WEBP, and allows batch uploads for speed and convenience.",
      p3: <>You can download extracted text as <strong>.TXT</strong> or export all results in a <strong>single ZIP</strong>.</>,
      ctaPrefix: "👉 Try more tools on TTSForFree:",
      links: { tts: "Text to Speech", stt: "Speech to Text" },
    },
    howto: {
      h2: "How to extract text from images",
      steps: [
        "Upload or drag & drop your images into the OCR area.",
        "Wait while the AI scans and detects text.",
        "Download or copy your extracted text instantly.",
      ],
      ldName: "How to extract text from images online",
    },
    fs: {
      title: "Image to Text (OCR) — Free Online Converter",
      subtitle: <>Extract editable text from images instantly. Upload multiple JPG, PNG or WEBP files, review the results, then copy or download as <strong>.txt</strong>.</>,
    },
  },
  vi: {
    heroTitleHtml:
      'Trích xuất văn bản từ <strong>hình ảnh</strong> tức thì',
    heroSubtitle:
      "Kéo thả nhiều ảnh hoặc bấm để tải lên. Hỗ trợ JPG, PNG và WEBP.",
    about: {
      h2: "OCR (Image to Text) là gì?",
      p1: "OCR (Nhận dạng Ký tự Quang học) là công nghệ AI phát hiện chữ trong ảnh và chuyển thành văn bản có thể chỉnh sửa, tìm kiếm. Giúp tiết kiệm thời gian so với gõ tay cho tài liệu scan, ảnh chụp màn hình, ghi chú, file in ấn,…",
      p2: "Công cụ OCR trực tuyến miễn phí hỗ trợ JPG, PNG, WEBP và tải hàng loạt để xử lý nhanh, tiện lợi.",
      p3: <>Bạn có thể tải văn bản đã trích xuất dưới dạng <strong>.TXT</strong> hoặc xuất toàn bộ thành <strong>một file ZIP</strong>.</>,
      ctaPrefix: "👉 Dùng thêm công cụ tại TTSForFree:",
      links: { tts: "Chuyển Văn Bản Thành Giọng Nói", stt: "Nhận dạng giọng nói" },
    },
    howto: {
      h2: "Cách trích xuất chữ từ hình ảnh",
      steps: [
        "Tải ảnh lên hoặc kéo thả ảnh vào khu vực OCR.",
        "Chờ AI quét và nhận dạng văn bản.",
        "Sao chép hoặc tải xuống văn bản ngay lập tức.",
      ],
      ldName: "Cách trích xuất văn bản từ ảnh trực tuyến",
    },
    fs: {
      title: "Ảnh sang Văn bản (OCR) — Công cụ Miễn Phí",
      subtitle: <>Trích xuất văn bản có thể chỉnh sửa chỉ trong vài giây. Tải nhiều file JPG, PNG hoặc WEBP, xem kết quả rồi sao chép hoặc tải về dạng <strong>.txt</strong>.</>,
    },
  },
};

export default async function OCRPage({ params }: { params: ParamsLanguage }) {
  const { lang } = await params;
  const d = dict[lang] ?? dict.en;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 text-black">

      {/* Hero */}
      <section className="text-center">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          <span
            className="bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 bg-clip-text text-transparent"
            dangerouslySetInnerHTML={{ __html: d.heroTitleHtml }}
          />
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-muted-foreground sm:text-base">
          {d.heroSubtitle}
        </p>
      </section>

      {/* OCR TOOL */}
      <Ocr lang={lang} />

      {/* About OCR */}
      <section className="max-w-4xl mx-auto mt-20 px-4 mb-12">
        <h2 className="text-3xl sm:text-4xl font-semibold text-center text-stone-950 mb-6">
          {d.about.h2}
        </h2>
        <p className="text-lg text-stone-600 max-w-2xl mx-auto text-justify">
          {d.about.p1}
        </p>

        <div className="space-y-6 text-stone-700 leading-relaxed mt-6 text-justify">
          <p>{d.about.p2}</p>
          <p>{d.about.p3}</p>

          <p className="text-sm text-stone-600">
            {d.about.ctaPrefix}{" "}
            <Link href={lang === "en" ? "/" : "/vi/"} className="text-blue-600 underline">
              {d.about.links.tts}
            </Link>
            {" "}&{" "}
            <Link href={lang === "en" ? "/speech-to-text/" : "/vi/speech-to-text/"} className="text-blue-600 underline">
              {d.about.links.stt}
            </Link>.
          </p>
        </div>
      </section>

      {/* How-To + JSON-LD */}
      <section className="mt-16 max-w-3xl mx-auto px-4 mb-8">
        <h2 className="text-2xl font-semibold mb-4 text-stone-900">{d.howto.h2}</h2>
        <ol className="list-decimal pl-6 space-y-2 text-stone-800">
          {d.howto.steps.map((s, i) => <li key={i}>{s}</li>)}
        </ol>
      </section>

      {/* Features + FAQ + JSON-LD (auto từ FeatureSection) */}
      <FeatureSection
        title={d.fs.title}
        subtitle={d.fs.subtitle}
        features={ocrFeatures[lang]}
        faq={ocrFaq[lang]}
        withJsonLd
        jsonLdId="faq-ocr"
      />

      {/* HowTo JSON-LD i18n */}
      <Script
        id="howto-ocr"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HowTo",
            name: d.howto.ldName,
            step: d.howto.steps.map(text => ({ "@type": "HowToStep", text })),
          }),
        }}
      />
    </div>
  );
}