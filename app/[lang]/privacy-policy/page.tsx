// app/[lang]/privacy/page.tsx
import { Lang } from "@/app/lib/meta-i18n";
import type { Metadata } from "next";

export const dynamic = "force-static";
export const revalidate = 86400;

const metaByLang: Record<Lang, Metadata> = {
  en: {
    title: "Privacy Policy | TTS For Free",
    description:
      "Read our Privacy Policy to understand how TTS For Free collects, uses, and protects your personal information while using our Text-to-Speech service.",
    openGraph: {
      title: "Privacy Policy | TTS For Free",
      description:
        "Learn how TTS For Free securely collects, uses, and protects your personal data.",
      url: "https://ttsforfree.com/en/privacy/",
      siteName: "TTS For Free",
      locale: "en_US",
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: "Privacy Policy | TTS For Free",
      description:
        "Understand how TTS For Free protects your personal data with modern security practices.",
    },
  },
  vi: {
    title: "Chính Sách Quyền Riêng Tư | TTS For Free",
    description:
      "Tìm hiểu cách TTS For Free thu thập, sử dụng và bảo vệ thông tin cá nhân của bạn khi sử dụng dịch vụ Text-to-Speech.",
    openGraph: {
      title: "Chính Sách Quyền Riêng Tư | TTS For Free",
      description:
        "Chúng tôi bảo vệ dữ liệu cá nhân của bạn với các biện pháp bảo mật hiện đại.",
      url: "https://ttsforfree.com/vi/privacy/",
      siteName: "TTS For Free",
      locale: "vi_VN",
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: "Chính Sách Quyền Riêng Tư | TTS For Free",
      description:
        "Xem cách chúng tôi chăm sóc và bảo vệ dữ liệu cá nhân của bạn.",
    },
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return metaByLang[lang];
}

const content: Record<
  Lang,
  {
    heading: string;
    updated: string;
    html: string;
  }
> = {
  en: {
    heading: "Privacy Policy",
    updated: "Last updated: October 2025",
    html: `
      <h2>1. Introduction</h2>
      <p>We are committed to protecting your privacy and personal information when you use our Text-to-Speech (TTS) service...</p>

      <h2>2. Information We Collect</h2>
      <ul>
        <li><strong>User input:</strong> We may collect text...</li>
        <li><strong>Automatic data:</strong> IP, browser info...</li>
      </ul>
      <h2>3. How We Use Your Information</h2>
      <ul>
        <li>To provide TTS service</li>
        <li>Improve performance</li>
        <li>Ensure security</li>
      </ul>
      <h2>4. Sharing of Information</h2>
      <p>We do not sell personal information...</p>

      <h2>5. Information Security</h2>
      <p>We apply safeguards to protect your data...</p>

      <h2>6. Cookies and Tracking</h2>
      <p>We may use cookies for analytics... You can disable them.</p>

      <h2>7. Your Rights</h2>
      <p>You can request access, correction, deletion...</p>

      <h2>8. Changes to Policy</h2>
      <p>Updates will be posted here...</p>

      <h2>9. Contact Us</h2>
      <p>Email: <strong>thai00436@gmail.com</strong></p>
    `,
  },
  vi: {
    heading: "Chính Sách Quyền Riêng Tư",
    updated: "Cập nhật lần cuối: Tháng 10/2025",
    html: `
      <h2>1. Giới Thiệu</h2>
      <p>Chúng tôi cam kết bảo vệ quyền riêng tư...</p>

      <h2>2. Thông Tin Chúng Tôi Thu Thập</h2>
      <ul>
        <li><strong>Văn bản người dùng nhập:</strong> ...</li>
        <li><strong>Dữ liệu tự động:</strong> IP, trình duyệt...</li>
      </ul>

      <h2>3. Mục Đích Sử Dụng</h2>
      <ul>
        <li>Vận hành dịch vụ TTS</li>
        <li>Cải thiện hiệu suất</li>
        <li>Bảo mật</li>
      </ul>

      <h2>4. Chia Sẻ Thông Tin</h2>
      <p>Không bán hoặc chia sẻ trừ khi pháp luật yêu cầu.</p>

      <h2>5. Bảo Mật Thông Tin</h2>
      <p>Áp dụng các biện pháp bảo vệ phù hợp...</p>

      <h2>6. Cookies & Theo Dõi</h2>
      <p>Trang có thể dùng cookie... bạn có thể tắt.</p>

      <h2>7. Quyền của Bạn</h2>
      <p>Yêu cầu truy cập / sửa / xóa dữ liệu cá nhân.</p>

      <h2>8. Thay Đổi Chính Sách</h2>
      <p>Sẽ cập nhật tại trang này...</p>

      <h2>9. Liên Hệ</h2>
      <p>Email: <strong>thai00436@gmail.com</strong></p>
    `,
  },
};

export default async function PrivacyPolicyPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const { heading, updated, html } = content[lang];

  return (
    <main className="min-h-screen bg-white text-gray-800 px-6 py-16 md:px-20 lg:px-40">
      <section className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-2 text-gray-900 text-center">
          {heading}
        </h1>
        <p className="text-sm text-gray-500 mb-10 text-center">
          {updated}
        </p>
        <article
          className="space-y-6 text-lg leading-relaxed privacy-content"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </section>
    </main>
  );
}
