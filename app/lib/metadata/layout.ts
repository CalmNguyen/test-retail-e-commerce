// app/lib/site-metadata.ts
import type { Metadata } from "next";
import { Locale } from "../i18n";

const ORIGIN = "https://ttsforfree.com";

const t = {
  title: {
    en: "Free Text-to-Speech (TTS) Online | TTS For Free",
    vi: "Chuyển Văn Bản Thành Giọng Nói Miễn Phí | TTS For Free",
  },
  description: {
    en: "Convert text to natural-sounding speech online for free. No sign-up, fast rendering, multilingual voices (English, Vietnamese, and more).",
    vi: "Chuyển văn bản thành giọng nói tự nhiên hoàn toàn miễn phí. Không cần đăng ký, hỗ trợ nhiều giọng đọc tiếng Việt và tiếng Anh.",
  },
  keywords: {
    en: [
      "TTS For Free","free text to speech","TTS online","AI voice generator",
      "convert text to speech","text to mp3","natural voices","Vietnamese TTS","English TTS",
    ],
    vi: [
      "chuyển văn bản thành giọng nói","tts tiếng việt","đọc văn bản online",
      "chuyển text thành mp3","giọng AI tiếng Việt","tts miễn phí",
    ],
  },
  ogDesc: {
    en: "Free, fast and multilingual text-to-speech. Create natural voices with no sign-up.",
    vi: "Công cụ đọc văn bản bằng giọng nói AI miễn phí, nhanh và tự nhiên.",
  },
  twitterDesc: {
    en: "Convert text to speech online for free. Fast, no sign-up, multilingual voices.",
    vi: "Chuyển đổi văn bản thành giọng nói tự nhiên chỉ với một lần nhấp.",
  },
};

function normPath(path?: string): string {
  if (!path) return "";
  return path.startsWith("/") ? path : `/${path}`;
}

function withSlashEnd(u: string) {
  return u.endsWith("/") ? u : `${u}/`;
}

/**
 * Factory trả về Metadata mặc định theo lang (site-wide).
 * canonical = `/${lang}/`
 */
export function getSiteMetadata(lang: Locale): Metadata {
  const isVI = lang === "vi";
  const url = `${ORIGIN}/${lang}`;

  return {
    metadataBase: new URL(ORIGIN),
    title: {
      default: isVI ? t.title.vi : t.title.en,
      template: "%s | TTS For Free",
    },
    description: isVI ? t.description.vi : t.description.en,
    keywords: isVI ? t.keywords.vi : t.keywords.en,
    alternates: {
      canonical: withSlashEnd(url),
      languages: {
        en: `${ORIGIN}/en/`,
        vi: `${ORIGIN}/vi/`,
      },
    },
    openGraph: {
      title: isVI ? t.title.vi : t.title.en,
      description: isVI ? t.ogDesc.vi : t.ogDesc.en,
      url: withSlashEnd(url),
      siteName: "TTS For Free",
      locale: isVI ? "vi_VN" : "en_US",
      type: "website",
      images: [
        {
          url: `${ORIGIN}/images/ttsforfree-og.jpg`,
          width: 1200,
          height: 630,
          alt: isVI ? "Chuyển văn bản thành giọng nói miễn phí"
                    : "TTS For Free – Free Online Text-to-Speech",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: isVI ? t.title.vi : t.title.en,
      description: isVI ? t.twitterDesc.vi : t.twitterDesc.en,
      images: [`${ORIGIN}/images/ttsforfree-og.jpg`],
    },
    icons: {
      icon: [
        { url: "/ico/favicon-16x16.png", sizes: "16x16", type: "image/png" },
        { url: "/ico/favicon-32x32.png", sizes: "32x32", type: "image/png" },
        { url: "/ico/favicon.ico" },
      ],
      apple: [{ url: "/ico/apple-touch-icon.png", sizes: "180x180" }],
      shortcut: "/ico/favicon.ico",
    },
    applicationName: "TTS For Free",
    robots: {
      index: true,
      follow: true,
      // @ts-ignore
      "max-image-preview": "large",
    },
  };
}

/**
 * Factory cho PAGE: cho phép override title/desc/keywords và set canonical theo `path` hiện tại.
 * - `path`: đường dẫn *không có lang*, ví dụ: "/ocr", "/speech-to-text"
 * - `title`: {en, vi}   (nếu không truyền sẽ dùng site default)
 * - `description`: {en, vi}
 * - `keywords`: string[] tùy chọn
 */
export function getPageMetadata(
  lang: Locale,
  opts: {
    path?: string;
    title?: { en: string; vi: string };
    description?: { en: string; vi: string };
    keywords?: string[];
  } = {}
): Metadata {
  const base = getSiteMetadata(lang);
  const p = normPath(opts.path);
  const isVI = lang === "vi";

  const fullUrl = `${ORIGIN}/${lang}${p}`;
  const altEN = `${ORIGIN}/en${p}`;
  const altVI = `${ORIGIN}/vi${p}`;

  const titleText = opts.title ? (isVI ? opts.title.vi : opts.title.en)
                               : (isVI ? t.title.vi : t.title.en);
  const descText  = opts.description ? (isVI ? opts.description.vi : opts.description.en)
                                     : (isVI ? t.description.vi : t.description.en);

  return {
    ...base,
    title: { default: titleText, template: "%s | TTS For Free" },
    description: descText,
    keywords: opts.keywords ?? base.keywords,
    alternates: {
      canonical: withSlashEnd(fullUrl),
      languages: { en: withSlashEnd(altEN), vi: withSlashEnd(altVI) },
    },
    openGraph: {
      ...base.openGraph,
      title: titleText,
      description: isVI ? t.ogDesc.vi : t.ogDesc.en,
      url: withSlashEnd(fullUrl),
    },
    twitter: {
      ...base.twitter,
      title: titleText,
      description: isVI ? t.twitterDesc.vi : t.twitterDesc.en,
    },
  };
}
