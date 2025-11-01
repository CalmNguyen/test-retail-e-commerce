import { Locale } from "@/app/lib/i18n";

export const meta: Record<
  Locale,
  Record<
    string,
    {
      title: string;
      description: string;
    }
  >
> = {
  en: {
    home: {
      title: "TTS For Free – Free Online Text to Speech (AI Voices)",
      description:
        "Convert text to speech for free with realistic AI voices. Download MP3 instantly.",
    },
    about: {
      title: "About Us | TTS For Free",
      description:
        "Learn more about TTS For Free — a platform dedicated to making AI text-to-speech simple, accessible, and high-quality for everyone.",
    },
    ocr: {
      title: "Image to Text (OCR) | TTS For Free",
      description:
        "Extract text from images using OCR — fast, accurate, and completely free.",
    },
  },
  vi: {
    home: {
      title: "TTS Miễn Phí – Chuyển Văn Bản Thành Giọng Nói (AI)",
      description:
        "Chuyển văn bản thành giọng nói miễn phí với giọng AI tự nhiên. Tải MP3 tức thì.",
    },
    about: {
      title: "Về Chúng Tôi | TTS For Free",
      description:
        "Tìm hiểu về nền tảng TTS For Free — chuyển văn bản thành giọng nói chất lượng cao, dễ dùng và miễn phí.",
    },
    ocr: {
      title: "Ảnh Sang Văn Bản (OCR) | TTS For Free",
      description:
        "Chuyển ảnh thành văn bản nhanh chóng, chính xác và hoàn toàn miễn phí.",
    },
  },
};

export function getPageMeta(lang: Locale, page: string) {
  return meta[lang]?.[page] ?? meta["en"][page];
}
