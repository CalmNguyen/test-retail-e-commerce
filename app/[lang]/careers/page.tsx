import { isLocale, Locale } from "@/app/lib/i18n";
import { buildMetadata, I18nMetaInput, Lang } from "@/app/lib/meta-i18n";
import { ParamsLanguage } from "@/app/model/base.model";
import type { Metadata } from "next";
// ✅ Trang tĩnh — load nhanh
export const dynamic = "force-static";
export const revalidate = 86400;

// ✅ Metadata: giữ nguyên của bạn + bản dịch Việt
const careersMeta: I18nMetaInput = {
  path: "/careers/",

  title: {
    en: "Careers | TTS For Free",
    vi: "Tuyển Dụng | TTS For Free",
  },

  description: {
    en: "Join TTS For Free — a technology-driven team dedicated to making content more engaging and accessible through advanced Text-to-Speech (TTS) technology.",
    vi: "Tham gia cùng TTS For Free — đội ngũ công nghệ giúp nội dung trở nên dễ tiếp cận và sinh động hơn với công nghệ Text-to-Speech tiên tiến.",
  },

  keywords: {
    en: [
      "TTS For Free careers",
      "tts jobs",
      "work at ttsforfree",
      "AI jobs",
      "text to speech jobs",
      "voice technology careers",
    ],
    vi: [
      "TTS For Free tuyển dụng",
      "việc làm tts",
      "cơ hội nghề nghiệp AI",
      "công nghệ giọng nói",
      "việc làm text to speech",
    ],
  },

  ogTitle: {
    en: "Careers | TTS For Free",
    vi: "Tuyển Dụng | TTS For Free",
  },

  ogDescription: {
    en: "Be part of our mission to improve accessibility and user experience through voice technology. Explore opportunities to grow with TTS For Free.",
    vi: "Đồng hành cùng chúng tôi trong sứ mệnh nâng cao trải nghiệm và khả năng tiếp cận nội dung thông qua công nghệ giọng nói AI.",
  },

  twitterTitle: {
    en: "Careers | TTS For Free",
    vi: "Tuyển Dụng | TTS For Free",
  },

  twitterDescription: {
    en: "Join the TTS For Free team and help us make text-to-speech technology more accessible to everyone.",
    vi: "Cùng TTS For Free giúp công nghệ Text-to-Speech tiếp cận mọi người dễ dàng hơn.",
  },
};

export async function generateMetadata({ params }: { params: ParamsLanguage }) {
  const { lang } = await params;
  const current = isLocale(lang) ? lang : "en";
  return buildMetadata(careersMeta, current);
}
// (khuyến nghị) build SSG cho 2 locale
export function generateStaticParams() {
  return [{ lang: "en" }, { lang: "vi" }];
}
// ✅ Nội dung song ngữ đơn giản
const content: Record<Lang, { heading: string; paras: string[] }> = {
  en: {
    heading: "Careers",
    paras: [
      "We are a technology-focused team passionate about enhancing accessibility and user experience through voice technology. Our mission is to make content more engaging and inclusive by providing an easy-to-use, high-quality Text-to-Speech (TTS) service.",
      "Whether you're a student, content creator, or business professional, our platform helps transform written text into natural-sounding speech— quickly and efficiently. We believe in simplicity, privacy, and performance.",
      "At TTS For Free, we value creativity, collaboration, and a shared passion for technology that makes a real difference. We're always open to connecting with developers, designers, and creators who share our vision.",
      `If you’re interested in working with us or contributing to our mission, please contact us at <a href="mailto:thai00436@gmail.com" class="text-blue-600 underline hover:text-blue-800">thai00436@gmail.com</a>.`,
    ],
  },
  vi: {
    heading: "Tuyển Dụng",
    paras: [
      "Chúng tôi là đội ngũ tập trung vào công nghệ, đam mê nâng cao khả năng tiếp cận và trải nghiệm người dùng thông qua công nghệ giọng nói AI.",
      "Dù bạn là học sinh, nhà sáng tạo nội dung hay chuyên gia, nền tảng của chúng tôi giúp chuyển văn bản thành giọng nói tự nhiên nhanh chóng và hiệu quả.",
      "Tại TTS For Free, chúng tôi đề cao sáng tạo, hợp tác và mục tiêu tạo ra tác động thật sự đến cộng đồng.",
      `Bạn quan tâm và muốn đồng hành cùng chúng tôi? Hãy liên hệ qua email: <a href="mailto:thai00436@gmail.com" class="text-blue-600 underline hover:text-blue-800">thai00436@gmail.com</a>.`,
    ],
  },
} as const;

export default async function CareersPage({ params }: { params: ParamsLanguage }) {
  const { lang } = await params;
  const { heading, paras } = content[lang];

  return (
    <main className="max-w-3xl mx-auto p-6 text-black">
      <h1 className="text-3xl font-bold mb-4">{heading}</h1>

      {paras.map((p, i) => (
        <p
          key={i}
          className="mb-4"
          dangerouslySetInnerHTML={{ __html: p }}
        />
      ))}
    </main>
  );
}
