import { Lang } from "@/app/lib/meta-i18n";
import { Feature, FaqItem } from "@/app/model/base.model";

export const sttFeatures: Record<Lang, Feature[]> = {
  en: [
    {
      title: "Real-Time Transcription",
      description:
        "Convert your voice into text instantly using your browser microphone. Perfect for dictation, note-taking, or captioning.",
    },
    {
      title: "Supports 70+ Languages",
      description:
        "Recognize speech in English, Vietnamese, Spanish, French, and more. Choose your language for the best accuracy.",
    },
    {
      title: "Free & Easy to Use",
      description:
        "Start speaking with one click — no sign-up required. Just allow mic access and watch your speech turn into text.",
    },
  ],
  vi: [
    {
      title: "Chuyển Giọng Nói Thành Văn Bản Theo Thời Gian Thực",
      description:
        "Chuyển giọng nói của bạn thành văn bản ngay lập tức qua micro trình duyệt. Hoàn hảo cho nhập liệu bằng giọng nói, ghi chú hoặc tạo phụ đề.",
    },
    {
      title: "Hỗ Trợ 70+ Ngôn Ngữ",
      description:
        "Nhận dạng tiếng Việt, tiếng Anh và nhiều ngôn ngữ khác. Chọn đúng ngôn ngữ để đạt độ chính xác tốt nhất.",
    },
    {
      title: "Miễn Phí & Dễ Dùng",
      description:
        "Nhấn một lần là nói ngay — không cần đăng ký. Chỉ cần cho phép truy cập micro và xem giọng nói chuyển thành văn bản.",
    },
  ],
};

export const sttFaq: Record<Lang, FaqItem[]> = {
  en: [
    {
      q: "What is Speech to Text and how does it work?",
      a: "Speech to Text converts spoken words into written text in real time. Click the mic icon, allow access, and start speaking.",
    },
    {
      q: "How can I use the Speech to Text feature online?",
      a: "Click the microphone button, grant mic permission, and speak near your device. You can stop anytime and copy/download the text.",
    },
    {
      q: "Does it support English and other languages?",
      a: "Yes. It supports English, Vietnamese, and many other languages/accents. Choose your language for better accuracy.",
    },
    {
      q: "Which browsers support Speech to Text best?",
      a: "Chrome and Edge offer the most reliable Web Speech API support; others may be limited or use server fallback.",
    },
    {
      q: "Is the Speech to Text service free?",
      a: "Yes. Basic recognition is free without registration. Premium/API plans provide advanced features.",
    },
    {
      q: "Is my voice data stored or shared?",
      a: "Audio is processed securely and kept temporarily to generate the transcription. See the Privacy Policy.",
    },
    {
      q: "Can developers integrate Speech to Text into their apps?",
      a: "Yes. We offer a developer API for speech recognition and transcription.",
    },
  ],
  vi: [
    {
      q: "Speech to Text là gì và hoạt động thế nào?",
      a: "Speech to Text chuyển lời nói thành văn bản theo thời gian thực. Nhấn biểu tượng micro, cho phép truy cập và bắt đầu nói.",
    },
    {
      q: "Làm sao dùng tính năng Chuyển Giọng Nói Thành Văn Bản?",
      a: "Nhấn nút micro, cho phép quyền micro và nói gần thiết bị. Bạn có thể dừng bất cứ lúc nào và sao chép/tải văn bản.",
    },
    {
      q: "Có hỗ trợ tiếng Anh và các ngôn ngữ khác không?",
      a: "Có. Hỗ trợ tiếng Việt, tiếng Anh và nhiều ngôn ngữ/giọng vùng khác. Chọn đúng ngôn ngữ để tăng độ chính xác.",
    },
    {
      q: "Trình duyệt nào hỗ trợ tốt nhất?",
      a: "Chrome và Edge hỗ trợ Web Speech API tốt nhất; các trình duyệt khác có thể bị hạn chế hoặc dựa vào xử lý phía server.",
    },
    {
      q: "Dịch vụ có miễn phí không?",
      a: "Có. Nhận dạng cơ bản miễn phí không cần đăng ký. Gói Premium/API sẽ cung cấp tính năng nâng cao.",
    },
    {
      q: "Dữ liệu giọng nói của tôi có được lưu trữ không?",
      a: "Âm thanh được xử lý an toàn và chỉ lưu tạm thời để tạo bản chuyển đổi. Xem thêm trong Chính sách Bảo Mật.",
    },
    {
      q: "Có API cho Speech to Text không?",
      a: "Có. Nhà phát triển có thể tích hợp khả năng nhận dạng giọng nói vào ứng dụng.",
    },
  ],
};
