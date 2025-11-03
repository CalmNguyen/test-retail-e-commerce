import { isLocale, Locale } from "@/app/lib/i18n";
import { buildMetadata, Lang } from "@/app/lib/meta-i18n";
import { Metadata } from "next";
import React from "react";
import { aboutMeta } from "./about-us";
import { ParamsLanguage } from "@/app/model/base.model";

// ✅ Nội dung theo từng ngôn ngữ
const aboutContent: Record<Lang, { heading: string; paragraphs: string[] }> = {
  en: {
    heading: "About Us",
    paragraphs: [
      "We are a technology-driven team passionate about improving accessibility and user experience through advanced voice technology.",
      "Our mission is to make digital content more engaging and inclusive by offering a high-quality, easy-to-use Text-to-Speech (TTS) platform.",
      "Whether you're a student, content creator, or business professional, our service helps you transform written text into natural, expressive speech — instantly and efficiently.",
      "We believe in simplicity, privacy, and performance. That’s why our system is built to be intuitive, secure, and accessible across all devices.",
    ],
  },
  vi: {
    heading: "Về Chúng Tôi",
    paragraphs: [
      "Chúng tôi là một đội ngũ đam mê công nghệ, tập trung vào việc nâng cao khả năng tiếp cận và trải nghiệm người dùng qua công nghệ giọng nói hiện đại.",
      "Sứ mệnh của chúng tôi là giúp nội dung số trở nên sinh động và dễ tiếp cận hơn bằng nền tảng Text-to-Speech (TTS) dễ dùng, chất lượng cao.",
      "Dù bạn là học sinh, nhà sáng tạo nội dung hay chuyên gia, dịch vụ của chúng tôi giúp chuyển văn bản thành giọng nói tự nhiên — nhanh chóng và hiệu quả.",
      "Chúng tôi đề cao sự đơn giản, quyền riêng tư và hiệu suất. Hệ thống được xây dựng trực quan, bảo mật và hoạt động tốt trên mọi thiết bị.",
    ],
  },
};
// ✅ Tự tạo metadata theo lang
// ✅ generateMetadata: thêm canonical + hreflang (+ OG url)
export async function generateMetadata({ params }: { params: ParamsLanguage }) {
  const { lang } = await params;
  return buildMetadata(aboutMeta, lang);
}

// (khuyến nghị) build SSG cho 2 locale
export function generateStaticParams() {
  return [{ lang: "en" }, { lang: "vi" }];
}
export default async function AboutUsPage({ params }: { params: ParamsLanguage }) {
  const { lang } = await params;
  const { heading, paragraphs } = aboutContent[lang];

  return (
    <main className="min-h-screen bg-white text-gray-800 px-6 py-16 md:px-20 lg:px-40">
      <section className="max-w-3xl mx-auto text-center">
        <h1 className="text-4xl font-bold mb-6 text-gray-900">{heading}</h1>

        {paragraphs.map((p, i) => (
          <p key={i} className="text-lg leading-relaxed mb-6">
            {p}
          </p>
        ))}
      </section>
    </main>
  );
}