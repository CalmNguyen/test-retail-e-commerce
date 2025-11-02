import { Lang } from "@/app/lib/meta-i18n";
import { FaqItem, Feature } from "@/app/model/base.model";

export const ttsFeatures: Record<Lang, Feature[]> = {
  en: [
    { title: "1,500+ Voices", description: "Choose from a wide selection of natural-sounding voices across multiple languages and accents." },
    { title: "Free to Use", description: "Convert text to speech at no cost. Great for personal projects and small businesses." },
    { title: "Easy to Use", description: 'Simple interface with customizable voice settings. Just paste your text and click "Generate".' },
  ],
  vi: [
    { title: "1.500+ Giọng Nói", description: "Lựa chọn đa dạng giọng đọc tự nhiên trên nhiều ngôn ngữ và vùng miền." },
    { title: "Hoàn Toàn Miễn Phí", description: "Chuyển văn bản thành giọng nói không tốn phí. Phù hợp dự án cá nhân và doanh nghiệp nhỏ." },
    { title: "Dễ Sử Dụng", description: 'Giao diện đơn giản với tuỳ chỉnh giọng nói. Chỉ cần nhập văn bản và nhấn "Generate".' },
  ],
};

export const ttsFaq: Record<Lang, FaqItem[]> = {
  en: [
    {
      q: "How does Text-to-Speech work?",
      a: "Text-to-Speech (TTS) converts written text into spoken audio using artificial intelligence. It analyzes sentence structure, punctuation and language rules to produce smooth and natural-sounding speech. This technology is used for voiceovers, accessibility, e-learning and more."
    },
    {
      q: "Is this tool free to use?",
      a: "Yes, TTS For Free allows you to generate high-quality speech for personal use at no cost. Some advanced voices or commercial use may require reviewing the provider’s license. Please see our Terms and Privacy Policy for more details."
    },
    {
      q: "What languages and voices are supported?",
      a: "We currently provide over 1,500 AI voices across more than 70 languages and regional accents. New voices are frequently added to support global creators."
    },
    {
      q: "Can I use the generated audio for YouTube videos?",
      a: "Yes, you can use your exported audio for creative projects like YouTube or social media. If your content is monetized or commercial-grade, make sure the chosen voice complies with its licensing terms."
    },
    {
      q: "How do I create the best-sounding speech?",
      a: "Write short sentences with proper punctuation, avoid excessive line breaks, and choose a voice that matches your content style. You can preview the voice before generating to ensure the best results."
    },
    {
      q: "How long are my files saved?",
      a: "We temporarily store your audio to help with playback and download reliability. Content may be removed automatically after a short period for security and performance reasons. See our Privacy Policy for full data details."
    },
    {
      q: "Can I generate long audio or multiple files?",
      a: "Yes. Logged-in users can generate longer text and process multiple files more efficiently. For large projects or automation, you can explore our API options."
    },
    {
      q: "Do you provide an API?",
      a: "Yes, developers can integrate voice generation into their applications. Visit our Developer Docs or contact support for API access information."
    }
  ],
  vi: [
    {
      q: "Text-to-Speech hoạt động như thế nào?",
      a: "Text-to-Speech (TTS) chuyển văn bản thành âm thanh bằng trí tuệ nhân tạo. Hệ thống phân tích cấu trúc câu, dấu câu và quy tắc ngôn ngữ để tạo giọng đọc mượt và tự nhiên. Công nghệ này được dùng cho lồng tiếng, hỗ trợ tiếp cận, e-learning và nhiều mục đích khác."
    },
    {
      q: "Công cụ này có miễn phí không?",
      a: "Có, TTS For Free cho phép bạn tạo giọng đọc chất lượng cao miễn phí cho mục đích cá nhân. Một số giọng nâng cao hoặc nội dung thương mại có thể yêu cầu tuân thủ giấy phép của nhà cung cấp. Hãy xem Điều khoản và Chính sách Bảo mật của chúng tôi để biết thêm chi tiết."
    },
    {
      q: "Hỗ trợ những ngôn ngữ và giọng nào?",
      a: "Hiện tại có hơn 1.500 giọng AI trên 70+ ngôn ngữ và vùng miền. Chúng tôi liên tục cập nhật giọng mới để hỗ trợ người dùng toàn cầu."
    },
    {
      q: "Dùng cho video YouTube được không?",
      a: "Được. Bạn có thể dùng âm thanh đã xuất cho YouTube hoặc mạng xã hội. Nếu nội dung kiếm tiền hoặc thương mại, hãy kiểm tra điều khoản giấy phép của giọng bạn chọn."
    },
    {
      q: "Làm sao để tạo giọng nghe hay nhất?",
      a: "Nên viết câu ngắn gọn, dấu câu rõ ràng, hạn chế xuống dòng quá nhiều và chọn giọng phù hợp nội dung. Bạn có thể nghe thử trước khi tạo file để đảm bảo chất lượng."
    },
    {
      q: "Âm thanh của tôi được lưu bao lâu?",
      a: "Chúng tôi lưu tạm thời để hỗ trợ phát và tải ổn định. Nội dung có thể bị xoá tự động sau một thời gian ngắn nhằm đảm bảo bảo mật và hiệu suất. Xem thêm trong Chính sách Bảo mật."
    },
    {
      q: "Có tạo file dài hoặc nhiều file được không?",
      a: "Có. Người dùng đăng nhập có thể tạo văn bản dài hơn và xử lý nhiều file hiệu quả hơn. Với dự án lớn hoặc tự động hóa, hãy xem tuỳ chọn API."
    },
    {
      q: "Có hỗ trợ API không?",
      a: "Có. Nhà phát triển có thể tích hợp khả năng tạo giọng đọc vào ứng dụng. Xem tài liệu Developer Docs hoặc liên hệ hỗ trợ để biết thêm chi tiết."
    }
  ],
};
