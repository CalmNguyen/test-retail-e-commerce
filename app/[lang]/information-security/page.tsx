// app/[lang]/information-security/page.tsx
import { isLocale, Locale } from "@/app/lib/i18n";
import { buildMetadata, I18nMetaInput, Lang } from "@/app/lib/meta-i18n";
import { ParamsLanguage } from "@/app/model/base.model";
import type { Metadata } from "next";

// Tối ưu hiệu năng: trang tĩnh + revalidate định kỳ
export const dynamic = "force-static";
export const revalidate = 86400;

// Union type & guard gọn trong file
const isLang = (v: string): v is Lang => v === "en" || v === "vi";

// ✅ Metadata: giữ nguyên bản EN bạn đưa + thêm bản VI tương ứng
const informationSecurityMeta: I18nMetaInput = {
  path: "/information-security/",

  title: {
    en: "Information Security | TTS For Free",
    vi: "Bảo Mật Thông Tin | TTS For Free",
  },

  description: {
    en: "TTS For Free takes your data security seriously. Learn how we protect user data with HTTPS encryption, secure cloud storage, and regular audits.",
    vi: "TTS For Free coi trọng bảo mật dữ liệu của bạn. Tìm hiểu cách chúng tôi bảo vệ dữ liệu người dùng bằng HTTPS, lưu trữ an toàn và rà soát định kỳ.",
  },

  keywords: {
    en: [
      "data security",
      "information security",
      "tts privacy",
      "ttsforfree security",
      "encrypted data storage",
      "secure cloud infrastructure"
    ],
    vi: [
      "bảo mật dữ liệu",
      "bảo mật thông tin",
      "quyền riêng tư tts",
      "bảo mật ttsforfree",
      "mã hóa dữ liệu",
      "hạ tầng lưu trữ an toàn"
    ],
  },

  ogTitle: {
    en: "Information Security | TTS For Free",
    vi: "Bảo Mật Thông Tin | TTS For Free",
  },

  ogDescription: {
    en: "Discover how TTS For Free protects your personal data using encryption, access control, and secure infrastructure.",
    vi: "Khám phá cách TTS For Free bảo vệ dữ liệu cá nhân bằng mã hóa, kiểm soát truy cập và hạ tầng an toàn.",
  },

  twitterTitle: {
    en: "Information Security | TTS For Free",
    vi: "Bảo Mật Thông Tin | TTS For Free",
  },

  twitterDescription: {
    en: "Your data is safe with TTS For Free. We apply modern encryption and strict access controls to ensure privacy and protection.",
    vi: "Dữ liệu của bạn được bảo vệ với mã hóa hiện đại và kiểm soát truy cập nghiêm ngặt tại TTS For Free.",
  },
};

// Next 15: cần await params trong generateMetadata
export async function generateMetadata({ params }: { params: ParamsLanguage }) {
  const { lang } = await params;
  const current = isLocale(lang) ? lang : "en";
  return buildMetadata(informationSecurityMeta, current);
}

// (khuyến nghị) build SSG cho 2 locale
export function generateStaticParams() {
  return [{ lang: "en" }, { lang: "vi" }];
}
// Nội dung song ngữ
const content: Record<
  Lang,
  {
    heading: string;
    intro: string;
    bullets: string[];
    body2: string;
    contactHtml: string;
  }
> = {
  en: {
    heading: "Information Security",
    intro:
      'At <strong>TTS For Free</strong>, we take your data security seriously. To protect your personal information, we implement a combination of technical, administrative, and physical safeguards, including but not limited to:',
    bullets: [
      "HTTPS encryption for all data transmissions between your device and our servers.",
      "Restricting access to personal data to authorized personnel only.",
      "Regular security audits and vulnerability assessments.",
      "Storing data in secure environments using trusted cloud infrastructure providers.",
    ],
    body2:
      "Despite our best efforts, no method of transmission over the Internet or electronic storage is completely secure. Therefore, we cannot guarantee absolute security. However, we are committed to responding promptly to any data breach or threat and taking all necessary actions to protect user information.",
    contactHtml:
      'If you believe your interaction with our service is no longer secure, please contact us immediately at <a href="mailto:thai00436@gmail.com" class="text-blue-600 underline">thai00436@gmail.com</a>.',
  },
  vi: {
    heading: "Bảo Mật Thông Tin",
    intro:
      "Tại <strong>TTS For Free</strong>, chúng tôi coi trọng bảo mật dữ liệu của bạn. Để bảo vệ thông tin cá nhân, chúng tôi áp dụng kết hợp nhiều biện pháp kỹ thuật, quản trị và vật lý, bao gồm nhưng không giới hạn:",
    bullets: [
      "Mã hóa HTTPS cho mọi truyền tải dữ liệu giữa thiết bị của bạn và máy chủ.",
      "Giới hạn truy cập dữ liệu cá nhân chỉ cho nhân sự được ủy quyền.",
      "Rà soát bảo mật và đánh giá lỗ hổng định kỳ.",
      "Lưu trữ trong môi trường an toàn trên hạ tầng đám mây đáng tin cậy.",
    ],
    body2:
      "Dù luôn nỗ lực tối đa, không phương thức truyền tải Internet hay lưu trữ điện tử nào an toàn tuyệt đối. Do đó, chúng tôi không thể đảm bảo an ninh tuyệt đối. Tuy nhiên, chúng tôi cam kết phản hồi nhanh chóng khi có sự cố hoặc nguy cơ, và thực hiện mọi biện pháp cần thiết để bảo vệ thông tin người dùng.",
    contactHtml:
      'Nếu bạn nghi ngờ việc tương tác với dịch vụ không còn an toàn, vui lòng liên hệ ngay qua <a href="mailto:thai00436@gmail.com" class="text-blue-600 underline">thai00436@gmail.com</a>.',
  },
};

// Page component: Next 15 → await params
export default async function InformationSecurityPage({ params }: { params: ParamsLanguage }) {
  const { lang } = await params;
  const chosen: Lang = isLang(lang) ? lang : "en";
  const { heading, intro, bullets, body2, contactHtml } = content[chosen];

  return (
    <main className="max-w-3xl mx-auto p-6 text-gray-800">
      <h1 className="text-3xl font-bold mb-4">{heading}</h1>

      <p
        className="mb-4"
        dangerouslySetInnerHTML={{ __html: intro }}
      />

      <ul className="list-disc ml-6 mb-4 space-y-2">
        {bullets.map((b, i) => (
          <li key={i}>{b}</li>
        ))}
      </ul>

      <p className="mb-4">{body2}</p>

      <p dangerouslySetInnerHTML={{ __html: contactHtml }} />
    </main>
  );
}
