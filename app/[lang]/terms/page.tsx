import { isLocale, Locale } from "@/app/lib/i18n";
import { buildMetadata, I18nMetaInput, Lang } from "@/app/lib/meta-i18n";
import { ParamsLanguage } from "@/app/model/base.model";
import type { Metadata } from "next";

export const dynamic = "force-static";
export const revalidate = 86400;

// ✅ Metadata: dùng bản bạn đưa cho EN + thêm bản VI tương đương
const termsMeta: I18nMetaInput = {
  path: "/terms/",

  title: {
    en: "Terms of Service | TTS For Free",
    vi: "Điều Khoản Sử Dụng | TTS For Free",
  },

  description: {
    en: "Read the Terms of Service for TTS For Free. Learn about account responsibilities, content usage, and limitations.",
    vi: "Đọc Điều Khoản Sử Dụng của TTS For Free: trách nhiệm tài khoản, quyền nội dung và các giới hạn trách nhiệm.",
  },

  keywords: {
    en: [
      "terms of service",
      "terms and conditions",
      "tts agreement",
      "account usage rules",
      "content rights",
      "liability limitations"
    ],
    vi: [
      "điều khoản sử dụng",
      "điều khoản và điều kiện",
      "quy định dịch vụ",
      "trách nhiệm tài khoản",
      "quyền nội dung",
      "giới hạn trách nhiệm"
    ],
  },

  ogTitle: {
    en: "Terms of Service | TTS For Free",
    vi: "Điều Khoản Sử Dụng | TTS For Free",
  },

  ogDescription: {
    en: "Understand the rules and guidelines for using TTS For Free services, including account responsibilities, content usage, and liability limitations.",
    vi: "Tìm hiểu quy định khi sử dụng dịch vụ TTS For Free, bao gồm trách nhiệm tài khoản, quyền nội dung và giới hạn trách nhiệm.",
  },

  twitterTitle: {
    en: "Terms of Service | TTS For Free",
    vi: "Điều Khoản Sử Dụng | TTS For Free",
  },

  twitterDescription: {
    en: "Check out the Terms of Service for TTS For Free, covering account usage, content rights, and limitations of liability.",
    vi: "Xem Điều Khoản Sử Dụng của TTS For Free về việc dùng tài khoản, quyền nội dung và giới hạn trách nhiệm.",
  },
};

export async function generateMetadata({ params }: { params: ParamsLanguage }) {
  const { lang } = await params;
  const current = isLocale(lang) ? lang : "en";
  return buildMetadata(termsMeta, current);
}
// (khuyến nghị) build SSG cho 2 locale
export function generateStaticParams() {
  return [{ lang: "en" }, { lang: "vi" }];
}
// ✅ Nội dung EN/VI
const content : Record<Lang, 
  { heading: string; 
    updated: string;
    sections: any[]
   }> =  {
  en: {
    heading: "Terms of Service",
    updated: "Last Updated: October 17, 2025",
    sections: [
      { h: "1. Acceptance of Terms", p: `By using our website and services, you agree to comply with and be bound by these Terms of Service. If you do not agree, please do not use our website.` },
      { h: "2. Use of Services", p: `You may use our services for lawful purposes only. You are responsible for any content you upload or generate.` },
      { h: "3. Account Responsibilities", p: `If you create an account, you are responsible for maintaining the security of your account and password. You agree to notify us immediately of any unauthorized use.` },
      { h: "4. Content and Intellectual Property", p: `All content on the website, including text, images, and code, is owned by us or our licensors. You may not reproduce or redistribute our content without permission.` },
      { h: "5. Limitation of Liability", p: `We provide services "as is" and are not responsible for any damages resulting from use of our website.` },
      { h: "6. Changes to Terms", p: `We may update these Terms from time to time. Continued use of the service constitutes acceptance of the changes.` },
      { h: "7. Contact Us", p: `For questions about these Terms, please contact us at <a href="mailto:thai00436@gmail.com" class="text-blue-600 underline hover:text-blue-800">thai00436@gmail.com</a>.` },
    ],
  },
  vi: {
    heading: "Điều Khoản Sử Dụng",
    updated: "Cập nhật lần cuối: 17/10/2025",
    sections: [
      { h: "1. Chấp Nhận Điều Khoản", p: `Khi sử dụng website và dịch vụ của chúng tôi, bạn đồng ý tuân thủ và bị ràng buộc bởi các Điều Khoản này. Nếu không đồng ý, vui lòng không sử dụng website.` },
      { h: "2. Sử Dụng Dịch Vụ", p: `Bạn chỉ được sử dụng dịch vụ cho mục đích hợp pháp. Bạn tự chịu trách nhiệm với mọi nội dung tải lên hoặc tạo ra.` },
      { h: "3. Trách Nhiệm Tài Khoản", p: `Nếu tạo tài khoản, bạn chịu trách nhiệm bảo mật tài khoản và mật khẩu. Bạn đồng ý thông báo ngay khi có sử dụng trái phép.` },
      { h: "4. Nội Dung & Sở Hữu Trí Tuệ", p: `Mọi nội dung trên website (văn bản, hình ảnh, mã nguồn) thuộc sở hữu của chúng tôi hoặc đơn vị cấp phép. Không được sao chép/phân phối lại khi chưa có phép.` },
      { h: "5. Giới Hạn Trách Nhiệm", p: `Dịch vụ được cung cấp “nguyên trạng” và chúng tôi không chịu trách nhiệm với bất kỳ thiệt hại nào phát sinh từ việc sử dụng website.` },
      { h: "6. Thay Đổi Điều Khoản", p: `Chúng tôi có thể cập nhật Điều Khoản theo thời gian. Việc tiếp tục sử dụng đồng nghĩa với việc bạn chấp nhận các thay đổi.` },
      { h: "7. Liên Hệ", p: `Nếu có câu hỏi về Điều Khoản, vui lòng liên hệ: <a href="mailto:thai00436@gmail.com" class="text-blue-600 underline hover:text-blue-800">thai00436@gmail.com</a>.` },
    ],
  },
};

export default async function TermsPage({ params }: { params: ParamsLanguage }){
  const { lang } = await params;
  const { heading, updated, sections } = content[lang];

  return (
    <main className="max-w-3xl mx-auto p-6 text-black">
      <h1 className="text-3xl font-bold mb-1">{heading}</h1>
      <p className="mb-6 text-gray-600">{updated}</p>

      {sections.map((s, i) => (
        <section key={i} className="mb-5">
          <h2 className="text-2xl font-semibold mb-2">{s.h}</h2>
          <p dangerouslySetInnerHTML={{ __html: s.p }} />
        </section>
      ))}
    </main>
  );
}
