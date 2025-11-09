import "react-toastify/dist/ReactToastify.css";
import TextToSpeechClient from "./components/tts/TextToSpeechClient";
import FeatureSection from "../BaseComponents/FeatureSectionBase";
import { ttsFaq, ttsFeatures } from "./content/tts.content";
import { isLocale, Locale } from "../lib/i18n";
import { Metadata } from "next";
import { buildMetadata, Lang } from "../lib/meta-i18n";
import { homeMeta } from "./home.meta";
import Link from "next/link";
import StepsGuide from "../BaseComponents/StepsGuide";
import { StepsGuideModel } from "../model/guide.model";
import { ParamsLanguage } from "../model/base.model";
export async function generateMetadata({ params }: { params: ParamsLanguage }) {
  const { lang } = await params;
  const current = isLocale(lang) ? lang : "en";
  return buildMetadata(homeMeta, current);
}
const dict: Record<Lang, {
  heroTitle: string;
  heroSubtitleHtml: string;
  about: {
    heading: string; p1: string; p2: string; p3: string;
    links: { books: string; ocr: string; stt: string };
    lead?: string;
  };
  features: { title: string; description: string }[];
  blockTitle: string;
  blogUrl: string
}> = {
  en: {
    heroTitle: "Text to Speech For Free",
    heroSubtitleHtml:
      'Access over <strong>70+ languages</strong> and <strong>1,500+ natural-sounding AI voices</strong>. Perfect for voiceovers, learning content, or accessibility tools.',
    about: {
      heading: "What is Text-to-Speech?",
      p1: "Text-to-Speech (TTS) technology converts written text into spoken voice using AI. It helps creators, students, and businesses produce professional audio in seconds — no microphone required.",
      p2: 'At <strong>TTS For Free</strong>, you can generate high-quality speech in <strong>70+ languages</strong> with <strong>1,500+ realistic voices</strong>. Perfect for YouTube videos, voiceovers, e-learning, presentation audio, or accessibility support.',
      p3: 'Simply enter your text, select a language and voice, and click <strong>Generate</strong>. You can preview, edit, and download your audio as <strong>MP3</strong> instantly — all for free.',
      lead: "👉 Also try our",
      links: { books: "Search books in library", ocr: "Image to Text (OCR)", stt: "Speech to Text" },
    },
    features: [
      { title: "70+ languages", description: "From English and Vietnamese to Japanese, Arabic, and more." },
      { title: "1,500+ voices", description: "Neural voices from leading providers with natural prosody." },
      { title: "Free MP3 export", description: "Preview and download instantly with no watermark." },
    ],
    blockTitle:"🔥 Voice sounds incorrect? Create too low? Check out these 5 quick fixes!",
    blogUrl: "/en/blogs/improve-tts-audio-quality-tips/"
  },
  vi: {
    heroTitle: "Chuyển Văn Bản Thành Giọng Nói (Miễn phí)",
    heroSubtitleHtml:
      "Truy cập <strong>70+ ngôn ngữ</strong> và <strong>1.500+ giọng AI tự nhiên</strong>. Hoàn hảo cho lồng tiếng, học tập hoặc hỗ trợ tiếp cận.",
    about: {
      heading: "Text-to-Speech là gì?",
      p1: "Text-to-Speech (TTS) là công nghệ chuyển văn bản thành giọng nói bằng AI. Giúp tạo audio chuyên nghiệp trong vài giây — không cần micro.",
      p2: "Tại <strong>TTS For Free</strong>, bạn có thể tạo giọng nói chất lượng cao với <strong>70+ ngôn ngữ</strong> và <strong>1.500+ giọng</strong>. Phù hợp video YouTube, e-learning, thuyết trình hoặc hỗ trợ tiếp cận.",
      p3: "Chỉ cần nhập văn bản, chọn ngôn ngữ và giọng đọc, rồi nhấn <strong>Generate</strong>. Bạn có thể xem trước và tải <strong>MP3</strong> ngay — hoàn toàn miễn phí.",
      lead: "👉 Dùng thêm",
      links: { books: "Tìm sách trong thư viện", ocr: "Ảnh sang Văn bản (OCR)", stt: "Nhận dạng giọng nói" },
    },
    features: [
      { title: "70+ ngôn ngữ", description: "Từ tiếng Việt, Anh đến Nhật, Ả Rập và nhiều hơn nữa." },
      { title: "1.500+ giọng", description: "Giọng neural tự nhiên, ngữ điệu tốt từ nhiều nhà cung cấp." },
      { title: "Tải MP3 miễn phí", description: "Xem trước và tải ngay không watermark." },
    ],
    blockTitle:"🔥 Voice đọc bị sai? Tạo quá chậm? Xem ngay 5 tips sửa lỗi!",
    blogUrl: "/vi/blogs/meo-cai-thien-chat-luong-giong-tts/"
  },
};
const dictStepsGuide: Record<Lang, StepsGuideModel> = {
  vi: {
    title: "Hướng dẫn nhanh",
    subtitle: "Làm theo các bước dưới đây để tạo giọng đọc AI.",
    steps: [
      {
        title: "Bước 1: Chọn ngôn ngữ",
        description: "Hãy chọn ngôn ngữ đầu ra phù hợp (ví dụ: Tiếng Việt hoặc Tiếng Anh).",
      },
      {
        title: "Bước 2: Chọn giọng nói",
        description: "Nhấn Review để nghe thử. Sau đó chỉnh volume, speed, pitch cho phù hợp.",
      },
      {
        title: "Bước 3: Nhập text",
        description: "Nếu giữ nguyên icon/emoji, TTS có thể sẽ diễn tả/đọc các icon đó.",
      },
      {
        title: "Bước 4: Ấn Generate",
        description: "Chờ hệ thống xử lý, sau đó nghe thử và tải về.",
      },
    ],
    tip: <>💡 Mẹo: Thử rút gọn câu hoặc thêm dấu câu nếu phát âm chưa tự nhiên.</>,
  },

  en: {
    title: "Quick guide",
    subtitle: "Follow the steps below to create AI speech.",
    steps: [
      {
        title: "Step 1: Choose language",
        description: "Pick your output language (e.g., Vietnamese or English).",
      },
      {
        title: "Step 2: Choose a voice",
        description: "Click Review to preview. Then tune volume, speed, and pitch.",
      },
      {
        title: "Step 3: Enter text",
        description: "If you keep emojis, TTS may try to verbalize/describe them.",
      },
      {
        title: "Step 4: Generate",
        description: "Wait for processing, then preview and download.",
      },
    ],
    tip: <>💡 Tip: Try shorter sentences or add punctuation if it sounds off.</>,
  },
};


export default async function Home({ params }: { params: ParamsLanguage }) {
  const { lang } = await params;
  const d = dict[lang];
  const step = dictStepsGuide[lang]
  return (
    <main className="px-6 py-0 mx-auto my-12 max-w-6xl mt-5">
      <Link
        href={d.blogUrl}
        className="my-4 block w-full bg-yellow-50 border border-yellow-300 hover:bg-yellow-100 transition-all duration-200 text-yellow-700 font-medium text-center py-2 rounded-lg"
      >
        {d.blockTitle}
      </Link>
      <TextToSpeechClient lang={lang} />
      <div className="mx-auto max-w-5xl px-4 py-8">
        <StepsGuide className="" model={step} />
        {/* hoặc tuỳ biến */}
        {/* <StepsGuide steps={[{ title: "Bước 1: ...", description: "..." }, ...]} /> */}
      </div>
      <FeatureSection
        title={d.heroTitle}
        subtitle={<span dangerouslySetInnerHTML={{ __html: d.heroSubtitleHtml }} />}
        features={ttsFeatures[lang]}
        faq={ttsFaq[lang]}
        withJsonLd
      />
      <section className="max-w-5xl mx-auto mt-20 px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-semibold text-stone-950 mb-4">
            {d.about.heading}
          </h2>
          <p className="text-lg text-stone-600 max-w-2xl mx-auto" dangerouslySetInnerHTML={{ __html: d.about.p1 }} />
        </div>

        <div className="grid gap-10 items-center">
          <div className="space-y-6 text-stone-700 leading-relaxed">
            <p dangerouslySetInnerHTML={{ __html: d.about.p2 }} />
            <p dangerouslySetInnerHTML={{ __html: d.about.p3 }} />

            <p className="text-stone-600 text-sm">
              {d.about.lead ? `${d.about.lead} ` : ""}
              {/* Nếu dùng LangLink trong canvas thì thay Link bằng LangLink để tự thêm /[lang] */}
              <Link href={lang === "en" ? "/books/" : `/vi/books/`} className="text-blue-600 underline">
                {d.about.links.books}
              </Link>{" "}
              <Link href={lang === "en" ? "/ocr/" : `/vi/ocr/`} className="text-blue-600 underline">
                {d.about.links.ocr}
              </Link>{" "}
              and{" "}
              <Link href={lang === "en" ? "/speech-to-text/" : `/vi/speech-to-text/`} className="text-blue-600 underline">
                {d.about.links.stt}
              </Link>{" "}
              tools.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}