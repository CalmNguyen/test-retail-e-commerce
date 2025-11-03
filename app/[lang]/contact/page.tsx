import { isLocale, Locale } from "@/app/lib/i18n";
import { buildMetadata, I18nMetaInput, Lang } from "@/app/lib/meta-i18n";
import { ParamsLanguage } from "@/app/model/base.model";
import type { Metadata } from "next";

export const dynamic = "force-static";
export const revalidate = 86400;

// ✅ Metadata: bản bạn đưa + bản Việt tương đương
const contactMeta: I18nMetaInput = {
  path: "/contact/",

  title: {
    en: "Contact Us | TTS For Free",
    vi: "Liên Hệ | TTS For Free",
  },

  description: {
    en: "Have questions or feedback about TTS For Free? Contact us via email or donate to support the project.",
    vi: "Bạn có câu hỏi hoặc góp ý về TTS For Free? Liên hệ qua email hoặc ủng hộ dự án để chúng tôi phát triển tốt hơn.",
  },

  keywords: {
    en: [
      "contact TTS For Free",
      "support TTS",
      "tts feedback",
      "email TTS For Free",
      "donate tts",
      "voice technology support",
    ],
    vi: [
      "liên hệ TTS For Free",
      "hỗ trợ tts",
      "góp ý tts",
      "email TTS For Free",
      "ủng hộ tts",
      "công nghệ giọng nói",
    ],
  },

  ogTitle: {
    en: "Contact Us | TTS For Free",
    vi: "Liên Hệ | TTS For Free",
  },

  ogDescription: {
    en: "Get in touch with TTS For Free for support, inquiries, or collaboration opportunities.",
    vi: "Liên hệ với TTS For Free để được hỗ trợ, trao đổi hoặc hợp tác.",
  },

  twitterTitle: {
    en: "Contact Us | TTS For Free",
    vi: "Liên Hệ | TTS For Free",
  },

  twitterDescription: {
    en: "Reach out to TTS For Free with your questions, feedback, or donation inquiries.",
    vi: "Gửi câu hỏi, góp ý hoặc yêu cầu ủng hộ tới TTS For Free.",
  },
};

export async function generateMetadata({ params }: { params: ParamsLanguage }){
  const { lang } = await params;
  const current = isLocale(lang) ? lang : "en";
  return buildMetadata(contactMeta, current);
}
// (khuyến nghị) build SSG cho 2 locale
export function generateStaticParams() {
  return [{ lang: "en" }, { lang: "vi" }];
}
// ✅ Nội dung song ngữ
const content : Record<Lang, { heading: string; body: string[] }> =  {
  en: {
    heading: "Contact Us",
    body: [
      `If you have any questions, concerns, or requests regarding our <a href="/en/privacy/" class="text-blue-600 underline hover:text-blue-800">Privacy Policy</a> or the way we handle your personal information, please feel free to reach out to us.`,
      `<strong>Email:</strong> <a href="mailto:thai00436@gmail.com" class="text-blue-600 underline hover:text-blue-800">thai00436@gmail.com</a>`,
      `<strong>Donate (MB Bank):</strong> 2803200100436 – Nguyễn Trọng Thái`,
      `<strong>PayPal:</strong> <a href="mailto:itngheoreviewtruyen@gmail.com" class="text-blue-600 underline hover:text-blue-800">itngheoreviewtruyen@gmail.com</a>`,
      `We appreciate your interest in <strong>TTS For Free</strong> and will do our best to respond to your inquiry as quickly as possible.`,
    ],
  },
  vi: {
    heading: "Liên Hệ",
    body: [
      `Nếu bạn có bất kỳ thắc mắc, yêu cầu hoặc góp ý về <a href="/vi/privacy/" class="text-blue-600 underline hover:text-blue-800">Chính Sách Quyền Riêng Tư</a> hoặc cách chúng tôi xử lý thông tin cá nhân, hãy liên hệ ngay.`,
      `<strong>Email:</strong> <a href="mailto:thai00436@gmail.com" class="text-blue-600 underline hover:text-blue-800">thai00436@gmail.com</a>`,
      `<strong>Ủng hộ (MB Bank):</strong> 2803200100436 – Nguyễn Trọng Thái`,
      `<strong>PayPal:</strong> <a href="mailto:itngheoreviewtruyen@gmail.com" class="text-blue-600 underline hover:text-blue-800">itngheoreviewtruyen@gmail.com</a>`,
      `Chúng tôi luôn trân trọng sự quan tâm của bạn đối với <strong>TTS For Free</strong> và sẽ phản hồi sớm nhất có thể.`,
    ],
  },
};

export default async function ContactPage({ params }: { params: ParamsLanguage }){
  const { lang } = await params;
  const { heading, body } = content[lang];

  return (
    <main className="max-w-3xl mx-auto p-6 text-gray-800">
      <h1 className="text-3xl font-bold mb-4">{heading}</h1>

      <div className="space-y-4">
        {body.map((html, i) => (
          <p key={i} dangerouslySetInnerHTML={{ __html: html }} />
        ))}
      </div>
    </main>
  );
}
