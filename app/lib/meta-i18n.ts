// app/lib/meta-i18n.ts
import type { Metadata } from "next";

// Có thể mở rộng thêm ngôn ngữ khác tùy ý
export type Lang = string; // ví dụ: 'en' | 'vi' | 'ja' | 'fr' ...

export type I18nText = Record<Lang, string>;
export type I18nList = Record<Lang, string[]>;

export type I18nMetaInput = {
  /** Đường dẫn *không có lang*, ví dụ: "/", "/ocr" */
  path: string;
  /** Tiêu đề mặc định cho trang */
  title: I18nText;
  /** Mô tả */
  description: I18nText;
  /** Keywords (tuỳ chọn) */
  keywords?: I18nList;
  /** OpenGraph/Twitter có thể override riêng, nếu không sẽ fallback từ title/description */
  ogTitle?: I18nText;
  ogDescription?: I18nText;
  twitterTitle?: I18nText;
  twitterDescription?: I18nText;
  /** Ảnh OG/Twitter (đường dẫn tuyệt đối hoặc tương đối từ origin) */
  image?: string; // default: /images/ttsforfree-og.jpg
};

const ORIGIN = "https://ttsforfree.com";

const trimSlashEnd = (s: string) => (s.endsWith("/") && s !== "/" ? s.slice(0, -1) : s);
const ensureLeadingSlash = (s: string) => (s.startsWith("/") ? s : `/${s}`);
const withSlashEnd = (s: string) => (s.endsWith("/") ? s : s + "/");

function pick<T>(
  dict: Record<string, T> | undefined,
  lang: string,
  fallback = "en"
): T | undefined {
  if (!dict) return undefined;
  return dict[lang] ?? dict[fallback];
}

/** Tạo map alternates.languages dựa trên các key có trong input.title */
function makeHreflangs(input: I18nMetaInput) {
  const langs = Object.keys(input.title);
  const path = ensureLeadingSlash(trimSlashEnd(input.path));
  const map: Record<string, string> = {};
  for (const l of langs) {
    map[l] = withSlashEnd(`${ORIGIN}/${l}${path === "/" ? "" : path}`);
  }
  return map;
}

/** Build Metadata theo lang hiện tại từ input i18n */
export function buildMetadata(input: I18nMetaInput, lang: string): Metadata {
  const path = ensureLeadingSlash(trimSlashEnd(input.path));
  const url = withSlashEnd(`${ORIGIN}/${lang}${path === "/" ? "" : path}`);
  const image = input.image ?? "/images/ttsforfree-og.jpg";

  const title = pick(input.title, lang) ?? "";
  const description = pick(input.description, lang) ?? "";

  const ogTitle = pick(input.ogTitle, lang) ?? title;
  const ogDescription = pick(input.ogDescription, lang) ?? description;

  const twTitle = pick(input.twitterTitle, lang) ?? title;
  const twDesc = pick(input.twitterDescription, lang) ?? description;

  const keywords = pick(input.keywords, lang);

  return {
    metadataBase: new URL(ORIGIN),
    title: { default: title, template: "%s | TTS For Free" },
    description,
    keywords,
    alternates: {
      canonical: url,
      languages: makeHreflangs(input),
    },
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url,
      siteName: "TTS For Free",
      locale: lang === "vi" ? "vi_VN" : "en_US",
      type: "website",
      images: [
        {
          url: image.startsWith("http") ? image : `${ORIGIN}${ensureLeadingSlash(image)}`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: twTitle,
      description: twDesc,
      images: [
        image.startsWith("http") ? image : `${ORIGIN}${ensureLeadingSlash(image)}`,
      ],
    },
    robots: {
      index: true,
      follow: true,
      // @ts-ignore
      "max-image-preview": "large",
    },
  };
}
