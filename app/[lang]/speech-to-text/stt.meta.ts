// app/[lang]/speech-to-text/stt.meta.ts
import type { I18nMetaInput } from "@/app/lib/meta-i18n";

export const sttMeta: I18nMetaInput = {
  // nếu site bạn dùng trailing slash, giữ "/speech-to-text/" để canonical đồng nhất
  path: "/speech-to-text/",
  title: {
    en: "Speech to Text — Free Online Voice Typing | TTSForFree",
    vi: "Chuyển Giọng Nói Thành Văn Bản (Miễn Phí) | TTS For Free",
  },
  description: {
    en: "Convert your voice to text instantly using your browser microphone. Supports 70+ languages including English and Vietnamese. Upload audio files for transcription. Free, no sign-up.",
    vi: "Chuyển giọng nói thành văn bản ngay trong trình duyệt. Hỗ trợ 70+ ngôn ngữ (cả tiếng Việt & tiếng Anh), có thể tải file audio để nhận dạng. Miễn phí, không cần đăng ký.",
  },
  keywords: {
    en: [
      "speech to text", "voice to text", "voice typing", "speech recognition",
      "online transcription", "convert voice to text", "microphone to text",
      "free speech to text", "English Vietnamese speech recognition",
      "TTSForFree speech to text",
    ],
    vi: [
      "chuyển giọng nói thành văn bản", "nhập liệu bằng giọng nói", "nhận dạng giọng nói",
      "chuyển âm thanh thành chữ", "chuyển voice sang text", "dịch vụ phiên âm online",
      "miễn phí speech to text", "nhận dạng tiếng Việt tiếng Anh",
      "TTSForFree speech to text",
    ],
  },
  ogTitle: {
    en: "Speech to Text — Free Online Voice Typing | TTSForFree",
    vi: "Chuyển Giọng Nói Thành Văn Bản (Miễn Phí) | TTS For Free",
  },
  ogDescription: {
    en: "Turn speech into text in real time. Free, accurate, and supports 70+ languages. Use your mic or upload an audio file.",
    vi: "Chuyển lời nói thành văn bản theo thời gian thực. Miễn phí, chính xác, hỗ trợ 70+ ngôn ngữ. Dùng micro hoặc tải file audio.",
  },
  twitterTitle: {
    en: "Free Speech to Text Converter | TTSForFree",
    vi: "Công Cụ Chuyển Voice Sang Text Miễn Phí | TTS For Free",
  },
  twitterDescription: {
    en: "Instantly convert voice to text online. No registration required. Multi-language support.",
    vi: "Chuyển giọng nói thành văn bản trực tuyến tức thì. Không cần đăng ký. Hỗ trợ đa ngôn ngữ.",
  },
  image: "https://ttsforfree.com/og/stt-1200x630.jpg",
};
