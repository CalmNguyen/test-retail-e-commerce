import { Locale } from "@/app/lib/i18n";
import type { Metadata } from "next";
// ✅ Trang tĩnh — load nhanh
export const dynamic = "force-static";
export const revalidate = 86400;

// ✅ Metadata: giữ nguyên của bạn + bản dịch Việt
const meta: Record<Locale, Metadata> = {
  en: {
    title: "Careers | TTS For Free",
    description:
      "Join TTS For Free — a technology-driven team dedicated to making content more engaging and accessible through advanced Text-to-Speech (TTS) technology.",
    openGraph: {
      title: "Careers | TTS For Free",
      description:
        "Be part of our mission to improve accessibility and user experience through voice technology. Explore opportunities to grow with TTS For Free.",
      url: "https://ttsforfree.com/en/careers/",
      siteName: "TTS For Free",
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Careers | TTS For Free",
      description:
        "Join the TTS For Free team and help us make text-to-speech technology more accessible to everyone.",
    },
  },
  vi: {
    title: "Tuyển Dụng | TTS For Free",
    description:
      "Tham gia cùng TTS For Free — đội ngũ công nghệ giúp nội dung trở nên dễ tiếp cận và sinh động hơn với công nghệ Text-to-Speech tiên tiến.",
    openGraph: {
      title: "Tuyển Dụng | TTS For Free",
      description:
        "Đồng hành cùng chúng tôi trong sứ mệnh nâng cao trải nghiệm và khả năng tiếp cận nội dung thông qua công nghệ giọng nói AI.",
      url: "https://ttsforfree.com/vi/careers/",
      siteName: "TTS For Free",
      locale: "vi_VN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Tuyển Dụng | TTS For Free",
      description:
        "Cùng TTS For Free giúp công nghệ Text-to-Speech tiếp cận mọi người dễ dàng hơn.",
    },
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: Locale }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return meta[lang];
}

// ✅ Nội dung song ngữ đơn giản
const content = {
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
};

export default async function CareersPage({ params }: { params: { lang: Locale } }) {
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
