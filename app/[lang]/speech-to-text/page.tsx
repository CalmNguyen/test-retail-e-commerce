import React, { JSX } from "react";
import SpeechToText from "./component/SpeechToText";
import { FeatureSectionSTT } from "./component/FeatureCardSTT";
import FeatureSection from "../../BaseComponents/FeatureSectionBase";
import { sttFaq, sttFeatures } from "../content/stt.content";
import Script from "next/script";
import { buildMetadata, Lang } from "@/app/lib/meta-i18n";
import { isLocale, Locale } from "@/app/lib/i18n";
import { Metadata } from "next";
import { sttMeta } from "./stt.meta";
import Link from "next/link";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: Locale }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const current = isLocale(lang) ? lang : "en";
  return buildMetadata(sttMeta, current);
}
const dict: Record<Lang, {
  about: {
    h2: string; p1: string; p2: string;
    ctaPrefix: string; links: { tts: string; ocr: string };
  };
  howto: { h2: string; steps: string[]; ldName: string };
  fs: { title: string; subtitle: JSX.Element };
}> = {
  en: {
    about: {
      h2: "What is Speech-to-Text?",
      p1: "Speech-to-Text (STT), or voice typing, is an AI technology that converts spoken audio into written text in real time. It helps users save time when writing notes, captions, essays, or meeting minutes — and supports accessibility for the hearing-impaired.",
      p2: "With TTS For Free, you can dictate using your microphone and instantly watch your speech turn into text — no installation required. It supports more than 70 languages including English and Vietnamese, making it useful for global users and multilingual transcription.",
      ctaPrefix: "👉 Try our other tools:",
      links: { tts: "Text to Speech", ocr: "Image to Text (OCR)" },
    },
    howto: {
      h2: "How to convert speech to text online",
      steps: [
        "Click the microphone button to start recording.",
        "Speak clearly close to your microphone.",
        "Click again to stop and copy the converted text.",
      ],
      ldName: "How to convert speech to text online",
    },
    fs: {
      title: "Speech to Text — Free Online Voice Typing",
      subtitle: (
        <>
          Convert your <strong>voice into text instantly</strong> using your browser microphone.
          Supports <strong>70+ languages</strong> including English and Vietnamese.
          Perfect for dictation, transcription, note-taking, and accessibility.
        </>
      ),
    },
  },
  vi: {
    about: {
      h2: "Speech-to-Text là gì?",
      p1: "Speech-to-Text (STT), hay nhập liệu bằng giọng nói, là công nghệ AI chuyển âm thanh nói thành văn bản theo thời gian thực. Giúp tiết kiệm thời gian khi ghi chú, tạo phụ đề, viết bài hoặc biên bản cuộc họp — đồng thời hỗ trợ tiếp cận cho người khiếm thính.",
      p2: "Với TTS For Free, bạn chỉ cần dùng micro trình duyệt để nói và thấy văn bản hiển thị ngay — không cần cài đặt. Hỗ trợ hơn 70 ngôn ngữ gồm cả tiếng Việt & tiếng Anh, phù hợp cho phiên âm đa ngữ.",
      ctaPrefix: "👉 Dùng thêm công cụ:",
      links: { tts: "Chuyển Văn Bản Thành Giọng Nói", ocr: "Ảnh sang Văn bản (OCR)" },
    },
    howto: {
      h2: "Cách chuyển giọng nói thành văn bản online",
      steps: [
        "Nhấn nút micro để bắt đầu ghi âm.",
        "Nói rõ ràng và gần micro.",
        "Nhấn lần nữa để dừng và sao chép văn bản đã chuyển.",
      ],
      ldName: "Cách chuyển giọng nói thành văn bản trực tuyến",
    },
    fs: {
      title: "Speech to Text — Nhập Liệu Bằng Giọng Nói Miễn Phí",
      subtitle: (
        <>
          Chuyển <strong>giọng nói thành văn bản tức thì</strong> ngay trong trình duyệt.
          Hỗ trợ <strong>70+ ngôn ngữ</strong> gồm tiếng Việt & tiếng Anh.
          Phù hợp nhập liệu, phiên âm, ghi chú và hỗ trợ tiếp cận.
        </>
      ),
    },
  },
};

export default async function STTPage({ params }: { params: { lang: Lang } }) {
  const { lang } = await params;
  const d = dict[lang] ?? dict.en;

  return (
    <div className="mx-auto max-w-5xl px-4 text-black">
      <SpeechToText />

      {/* About */}
      <section className="max-w-4xl mx-auto mt-10 px-4 mb-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-semibold text-stone-950 mb-4">
            {d.about.h2}
          </h2>
          <p className="text-lg text-stone-600 max-w-2xl mx-auto">
            {d.about.p1}
          </p>
        </div>

        <div className="space-y-6 text-stone-700 leading-relaxed text-justify">
          <p>{d.about.p2}</p>

          {/* Internal Links SEO (lang-aware) */}
          <p className="text-sm text-stone-600">
            {d.about.ctaPrefix}{" "}
            <Link href={lang === "en" ? "/tts/" : "/vi/tts/"} className="text-blue-600 underline">
              {d.about.links.tts}
            </Link>{" "}
            {lang === "en" ? "and" : "và"}{" "}
            <Link href={lang === "en" ? "/ocr/" : "/vi/ocr/"} className="text-blue-600 underline">
              {d.about.links.ocr}
            </Link>.
          </p>
        </div>
      </section>

      {/* How-To */}
      <section className="mt-12 max-w-3xl mx-auto px-4 mb-8">
        <h2 className="text-2xl font-semibold mb-3 text-stone-900">
          {d.howto.h2}
        </h2>
        <ol className="list-decimal pl-6 space-y-2 text-stone-800">
          {d.howto.steps.map((s, i) => <li key={i}>{s}</li>)}
        </ol>
      </section>

      {/* Features + FAQ + JSON-LD (auto) */}
      <FeatureSection
        title={d.fs.title}
        subtitle={d.fs.subtitle}
        features={sttFeatures[lang]}
        faq={sttFaq[lang]}
        withJsonLd
        jsonLdId="ld-faq-stt"
      />

      {/* HowTo JSON-LD i18n */}
      <Script
        id="howto-stt"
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