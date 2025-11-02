import { Locale } from "@/app/lib/i18n";
import Link from "next/link";

export function Footer({ lang = "en" as Locale }: { lang?: Locale }) {
  
  const t = footerText[lang] ?? footerText.en;

  const prefix = (path: string) => `/${lang}${path}`;

  return (
    <footer className="px-0 py-12 border-t border-gray-200 text-black bg-gray-50">
      <div className="grid gap-12 px-6 mx-auto max-w-screen-lg grid-cols-2 md:grid-cols-4">

        <FooterSection title={t.about.section} links={[
          { label: t.about.aboutUs, url: prefix("/about-us/") },
          { label: t.about.blog, url: prefix("/blogs/") },
          { label: t.about.careers, url: prefix("/careers/") },
        ]} />

        <FooterSection title={t.legal.section} links={[
          { label: t.legal.privacy, url: prefix("/privacy-policy/") },
          { label: t.legal.terms, url: prefix("/terms/") },
          { label: t.legal.security, url: prefix("/information-security/") },
        ]} />

        <FooterSection title={t.help.section} links={[
          { label: t.help.docs, url: prefix("/docs/") },
          { label: t.help.support, url: prefix("/contact/") },
          { label: t.help.contact, url: prefix("/contact/") },
        ]} />

        <FooterSection title={t.connect.section} links={[
          { label: "YouTube", url: "https://www.youtube.com/@Justamoment436", external: true },
          { label: "TikTok", url: "https://www.tiktok.com/@justamomentdev", external: true },
          { label: "Facebook", url: "https://www.facebook.com/share/g/17VpYCCF5J", external: true },
        ]} />

      </div>

      <div className="text-center text-sm text-neutral-400 mt-8">
        © {new Date().getFullYear()} <strong>TTS For Free</strong>. All rights reserved.
      </div>
    </footer>
  );
}

// Small helper rendering section blocks
function FooterSection({
  title,
  links,
}: {
  title: string;
  links: { label: string; url: string; external?: boolean }[];
}) {
  return (
    <div>
      <div className="font-semibold mb-3">{title}</div>
      <ul className="space-y-2">
        {links.map((l, i) =>
          l.external ? (
            <li key={i}>
              <a href={l.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                {l.label}
              </a>
            </li>
          ) : (
            <li key={i}>
              <Link href={l.url} className="text-blue-600 hover:underline">
                {l.label}
              </Link>
            </li>
          )
        )}
      </ul>
    </div>
  );
}

// ✅ i18n text ngay trong Footer, sau này thêm ngôn ngữ tại đây
const footerText = {
  en: {
    about: {
      section: "About",
      aboutUs: "About us",
      blog: "Blog",
      careers: "Careers",
    },
    legal: {
      section: "Legal",
      privacy: "Privacy Policy",
      terms: "Terms of Service",
      security: "Information Security",
    },
    help: {
      section: "Help",
      docs: "Developer Docs",
      support: "Support",
      contact: "Contact Us",
    },
    connect: {
      section: "Connect",
    },
  },

  vi: {
    about: {
      section: "Giới thiệu",
      aboutUs: "Về chúng tôi",
      blog: "Blog",
      careers: "Tuyển dụng",
    },
    legal: {
      section: "Pháp lý",
      privacy: "Quyền riêng tư",
      terms: "Điều khoản sử dụng",
      security: "Bảo mật thông tin",
    },
    help: {
      section: "Hỗ trợ",
      docs: "Tài liệu Dev",
      support: "Hỗ trợ",
      contact: "Liên hệ",
    },
    connect: {
      section: "Kết nối",
    },
  },
} as const satisfies Record<Locale, any>;