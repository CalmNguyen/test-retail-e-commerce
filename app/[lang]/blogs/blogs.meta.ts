// app/[lang]/blogs/blogs.meta.ts
import type { I18nMetaInput } from "@/app/lib/meta-i18n";

export const blogsMeta: I18nMetaInput = {
  path: "/blogs/",
  title: {
    en: "Blog – Guides, Tutorials & Product Updates | TTSForFree",
    vi: "Blog – Hướng Dẫn, Thủ Thuật & Cập Nhật Sản Phẩm | TTSForFree",
  },
  description: {
    en: "Read tips, tutorials, and product updates about Text-to-Speech, OCR, and Speech-to-Text. Practical guides for creators and developers.",
    vi: "Đọc mẹo, hướng dẫn và cập nhật sản phẩm về Text-to-Speech, OCR và Speech-to-Text. Nội dung hữu ích cho creator và developer.",
  },
  keywords: {
    en: [
      "tts blog","ocr guides","speech to text tutorials",
      "AI voice blog","ttsforfree blog","text to speech tips",
      "developers tutorials","seo tips","product updates"
    ],
    vi: [
      "blog tts","hướng dẫn ocr","nhận dạng giọng nói",
      "AI voice blog","ttsforfree blog","mẹo chuyển văn bản thành giọng nói",
      "hướng dẫn developer","blog seo","cập nhật sản phẩm"
    ],
  },
  ogTitle: {
    en: "TTSForFree Blog",
    vi: "Blog TTSForFree",
  },
  ogDescription: {
    en: "Guides and tutorials on TTS, OCR, Speech-to-Text, SEO tips, and product updates.",
    vi: "Hướng dẫn về TTS, OCR, Speech-to-Text, mẹo SEO và cập nhật sản phẩm.",
  },
  twitterTitle: {
    en: "TTSForFree Blog",
    vi: "Blog TTSForFree",
  },
  twitterDescription: {
    en: "Tutorials and updates for creators & developers using TTS, OCR, and STT.",
    vi: "Hướng dẫn và cập nhật dành cho creator & developer sử dụng TTS, OCR và STT.",
  },
  image: "https://ttsforfree.com/og/blogs-1200x630.jpg",
};
