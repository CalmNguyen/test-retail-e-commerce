// app/[lang]/home.meta.ts
import type { I18nMetaInput } from "@/app/lib/meta-i18n";

export const homeMeta: I18nMetaInput = {
  path: "/",
  title: {
    en: "TTS for Free – Free Online Text to Speech (AI Voices)",
    vi: "Chuyển Văn Bản Thành Giọng Nói Miễn Phí (AI Voice) | TTS For Free",
  },
  description: {
    en: "Convert text to speech for free with realistic AI voices. Download MP3 instantly.",
    vi: "Chuyển văn bản thành giọng nói tự nhiên miễn phí. Không cần đăng ký — tải MP3 ngay!",
  },
  keywords: {
    en: ["text to speech", "free TTS", "AI voice generator", "text to mp3", "online speech converter", "ttsforfree"],
    vi: ["chuyển văn bản thành giọng nói", "TTS miễn phí", "AI đọc văn bản", "chuyển text thành mp3", "ttsforfree"],
  },
  ogTitle: {
    en: "Free Text to Speech (AI Voices) | TTSForFree",
    vi: "Chuyển Văn Bản Thành Giọng Nói Miễn Phí | TTS For Free",
  },
  ogDescription: {
    en: "Convert text into realistic AI voice online. Fast, simple, and multilingual.",
    vi: "Giọng nói AI tự nhiên. Nhanh, miễn phí và đa ngôn ngữ.",
  },
  twitterTitle: {
    en: "TTS for Free – Free Online Text to Speech",
    vi: "Chuyển Văn Bản Thành Giọng Nói Miễn Phí",
  },
  twitterDescription: {
    en: "Free, fast, and multilingual AI voice generator. Convert text to speech instantly.",
    vi: "Công cụ đọc văn bản bằng giọng AI miễn phí — tải MP3 ngay.",
  },
  image: "/images/ttsforfree-og.webp",
};
