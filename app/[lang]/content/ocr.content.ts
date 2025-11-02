import { Lang } from "@/app/lib/meta-i18n";
import { FaqItem, Feature } from "../../model/base.model";

export const ocrFeatures: Record<Lang, Feature[]> = {
  en: [
    {
      title: "Batch Upload",
      description:
        "Drag & drop multiple images at once. Fast parallel processing with progress tracking.",
    },
    {
      title: "English & Vietnamese Support",
      description:
        "High-accuracy OCR for both English and Vietnamese text, even in mixed-language images.",
    },
    {
      title: "Export as TXT or ZIP",
      description:
        "Download each result as a .txt file or export all recognized text in a single ZIP package.",
    },
    {
      title: "Free to Use",
      description:
        "No registration required. Perfect for basic personal and educational use.",
    },
    {
      title: "Privacy-Focused",
      description:
        "Your files are processed securely and only stored long enough to complete the conversion.",
    },
    {
      title: "Better Accuracy Tips",
      description:
        "Use clear, high-contrast images with straight text. Avoid blur, noise, or distortion.",
    },
  ],
  vi: [
    {
      title: "Tải Hàng Loạt",
      description:
        "Kéo thả nhiều ảnh cùng lúc. Xử lý song song nhanh chóng kèm theo hiển thị tiến trình.",
    },
    {
      title: "Hỗ Trợ Tiếng Việt & Tiếng Anh",
      description:
        "Nhận dạng văn bản tiếng Việt và tiếng Anh với độ chính xác cao, kể cả ảnh trộn ngôn ngữ.",
    },
    {
      title: "Xuất TXT hoặc ZIP",
      description:
        "Tải từng file .txt hoặc xuất toàn bộ văn bản đã nhận dạng dưới dạng ZIP.",
    },
    {
      title: "Miễn Phí Sử Dụng",
      description:
        "Không cần đăng ký. Rất phù hợp cho mục đích cá nhân và giáo dục.",
    },
    {
      title: "Bảo Mật Dữ Liệu",
      description:
        "Ảnh được xử lý an toàn và chỉ lưu tạm thời để hoàn thành chuyển đổi.",
    },
    {
      title: "Mẹo Tăng Độ Chính Xác",
      description:
        "Dùng ảnh rõ nét, độ tương phản tốt, văn bản thẳng và tránh mờ hoặc nhiễu.",
    },
  ],
};

export const ocrFaq: Record<Lang, FaqItem[]> = {
  en: [
    {
      q: "What is Image to Text (OCR)?",
      a: "OCR (Optical Character Recognition) converts text inside images into editable and searchable text. Upload a picture or screenshot to extract the content instantly.",
    },
    {
      q: "Is the OCR service free?",
      a: "Yes. You can use it for free without creating an account.",
    },
    {
      q: "Which image formats are supported?",
      a: "We support JPG, PNG, and WEBP. You can upload multiple files at the same time.",
    },
    {
      q: "Does it support Vietnamese and English text?",
      a: "Yes. Our OCR engine recognizes both English and Vietnamese with high accuracy.",
    },
    {
      q: "Can I download all results at once?",
      a: "Yes. You can download individual .txt files or export everything in a single ZIP.",
    },
    {
      q: "How can I improve OCR accuracy?",
      a: "Use clear, high-resolution images with straight and non-blurred text. Good contrast helps too.",
    },
    {
      q: "Is my data private?",
      a: "Your images are processed securely and only retained temporarily for conversion. See our Privacy Policy for details.",
    },
  ],
  vi: [
    {
      q: "Image to Text (OCR) là gì?",
      a: "OCR (Optical Character Recognition) chuyển văn bản trong hình ảnh thành văn bản có thể chỉnh sửa và tìm kiếm. Tải ảnh hoặc chụp màn hình để trích xuất nội dung ngay lập tức.",
    },
    {
      q: "OCR có miễn phí không?",
      a: "Có. Bạn có thể sử dụng miễn phí mà không cần tạo tài khoản.",
    },
    {
      q: "Hỗ trợ định dạng ảnh nào?",
      a: "Hỗ trợ JPG, PNG và WEBP. Bạn có thể tải nhiều file cùng lúc.",
    },
    {
      q: "Có nhận dạng tiếng Việt và tiếng Anh không?",
      a: "Có. OCR xử lý văn bản tiếng Việt và tiếng Anh rất chính xác.",
    },
    {
      q: "Có tải tất cả kết quả một lần được không?",
      a: "Có. Bạn có thể tải từng file .txt hoặc xuất toàn bộ thành một file ZIP.",
    },
    {
      q: "Làm sao cải thiện độ chính xác OCR?",
      a: "Dùng ảnh rõ, văn bản thẳng, độ phân giải cao và độ tương phản tốt. Tránh mờ hoặc nhiễu.",
    },
    {
      q: "Dữ liệu của tôi có riêng tư không?",
      a: "Ảnh được xử lý an toàn và chỉ lưu tạm trong thời gian chuyển đổi. Tham khảo Chính sách Bảo mật để biết thêm chi tiết.",
    },
  ],
};
