import { Locale } from "@/app/lib/i18n";
import Link from "next/link";

type L = Locale;

export function Footer({ lang = "en" as L }: { lang?: L }) {
  const t = footerText[lang] ?? footerText.en;
  const prefix = (path: string) => `/${lang}${path}`;

  return (
    <footer className="px-0 py-12 border-t border-gray-200 text-black bg-gray-50">
      <div className="grid gap-12 px-6 mx-auto max-w-screen-lg grid-cols-2 md:grid-cols-5">

        {/* 1) Tools – trang kiếm traffic */}
        <FooterSection
          title={t.tools.section}
          links={[
            { label: t.tools.tts, url: prefix("/") },
            { label: t.tools.stt, url: prefix("/speech-to-text/") },
            { label: t.tools.ocr, url: prefix("/ocr/") },
            { label: t.tools.books, url: prefix("/books/") }, // optional
          ]}
        />

        {/* 2) Resources – Blog & Docs (blog để đăng hướng dẫn) */}
        <FooterSection
          title={t.resources.section}
          links={[
            { label: t.resources.blog, url: prefix("/blogs/") },
            { label: t.resources.docs, url: prefix("/docs/") },
          ]}
        />

        {/* 3) Company – giới thiệu (nofollow) */}
        <FooterSection
          title={t.company.section}
          links={[
            { label: t.company.about, url: prefix("/about-us/"), rel: "nofollow" },
            { label: t.company.careers, url: prefix("/careers/"), rel: "nofollow" },
          ]}
        />

        {/* 4) Support – trợ giúp */}
        <FooterSection
          title={t.support.section}
          links={[
            // nếu sau này có FAQ thì mở:
            // { label: t.support.faq, url: prefix("/faq/") },
            { label: t.support.contact, url: prefix("/contact/") },
          ]}
        />

        {/* 5) Legal – pháp lý (nofollow) */}
        <FooterSection
          title={t.legal.section}
          links={[
            { label: t.legal.privacy, url: prefix("/privacy-policy/"), rel: "nofollow" },
            { label: t.legal.terms, url: prefix("/terms/"), rel: "nofollow" },
            { label: t.legal.security, url: prefix("/information-security/"), rel: "nofollow" },
          ]}
        />
      </div>

      <div className="text-center text-sm text-neutral-400 mt-8">
        © {new Date().getFullYear()} <strong>TTS For Free</strong>. All rights reserved.
      </div>
    </footer>
  );
}

function FooterSection({
  title,
  links,
}: {
  title: string;
  links: { label: string; url: string; external?: boolean; rel?: string }[];
}) {
  return (
    <nav aria-label={title}>
      <div className="font-semibold mb-3">{title}</div>
      <ul className="space-y-2">
        {links.map((l, i) =>
          l.external ? (
            <li key={i}>
              <a
                href={l.url}
                target="_blank"
                rel={`noopener noreferrer${l.rel ? ` ${l.rel}` : ""}`}
                className="text-blue-600 hover:underline"
              >
                {l.label}
              </a>
            </li>
          ) : (
            <li key={i}>
              <Link
                href={l.url}
                rel={l.rel}
                prefetch={false}
                className="text-blue-600 hover:underline"
              >
                {l.label}
              </Link>
            </li>
          )
        )}
      </ul>
    </nav>
  );
}

const footerText = {
  en: {
    tools: {
      section: "Tools",
      tts: "Text to Speech",
      stt: "Speech to Text",
      ocr: "Image to Text (OCR)",
      books: "Search Books",
    },
    resources: {
      section: "Resources",
      blog: "Blog (Guides & Tutorials)",
      docs: "Developer Docs",
    },
    company: {
      section: "Company",
      about: "About us",
      careers: "Careers",
    },
    support: {
      section: "Support",
      contact: "Contact / Support",
      // faq: "FAQ",
    },
    legal: {
      section: "Legal",
      privacy: "Privacy Policy",
      terms: "Terms of Service",
      security: "Information Security",
    },
  },
  vi: {
    tools: {
      section: "Công cụ",
      tts: "Chuyển văn bản thành giọng nói",
      stt: "Chuyển giọng nói thành văn bản",
      ocr: "Nhận dạng chữ trong ảnh (OCR)",
      books: "Tra cứu sách",
    },
    resources: {
      section: "Tài nguyên",
      blog: "Blog (Hướng dẫn & Tutorial)",
      docs: "Tài liệu Dev",
    },
    company: {
      section: "Công ty",
      about: "Về chúng tôi",
      careers: "Tuyển dụng",
    },
    support: {
      section: "Hỗ trợ",
      contact: "Liên hệ / Hỗ trợ",
      // faq: "Câu hỏi thường gặp",
    },
    legal: {
      section: "Pháp lý",
      privacy: "Quyền riêng tư",
      terms: "Điều khoản sử dụng",
      security: "Bảo mật thông tin",
    },
  },
} as const satisfies Record<L, any>;
