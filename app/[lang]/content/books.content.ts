import { Lang } from "@/app/lib/meta-i18n";
import { Feature, FaqItem } from "@/app/model/base.model";

export const booksFeatures: Record<Lang, Feature[]> = {
  en: [
    {
      title: "Search Millions of Books",
      description:
        "Instantly browse book data from trusted sources including Google Books API.",
    },
    {
      title: "ISBN & Keyword Search",
      description:
        "Search by title, author, ISBN, or keywords to find exactly what you're looking for.",
    },
    {
      title: "Detailed Book Information",
      description:
        "View descriptions, authors, categories, publication details, ratings, and more.",
    },
    {
      title: "Preview & External Links",
      description:
        "Quickly check book previews or open the official store/library link in one click.",
    },
    {
      title: "Add to Favorite Lists",
      description:
        "Bookmark books you love to review later — synced when logged in.",
    },
    {
      title: "Free & Easy to Use",
      description:
        "No sign-up required for basic search. Perfect for students, readers, and researchers.",
    },
  ],
  vi: [
    {
      title: "Tìm Hàng Triệu Đầu Sách",
      description:
        "Duyệt dữ liệu sách tức thì từ các nguồn uy tín bao gồm Google Books API.",
    },
    {
      title: "Tìm Theo ISBN & Từ Khoá",
      description:
        "Tìm sách theo tiêu đề, tác giả, ISBN hoặc từ khoá để ra đúng thứ bạn cần.",
    },
    {
      title: "Thông Tin Sách Chi Tiết",
      description:
        "Xem mô tả, tác giả, danh mục, thông tin xuất bản, đánh giá và nhiều hơn nữa.",
    },
    {
      title: "Xem Trước & Liên Kết Ngoài",
      description:
        "Xem nhanh trang preview hoặc mở liên kết chính thức (cửa hàng/thư viện) chỉ với một cú nhấp.",
    },
    {
      title: "Thêm Vào Danh Sách Yêu Thích",
      description:
        "Lưu lại những sách bạn thích để xem sau — tự đồng bộ khi đăng nhập.",
    },
    {
      title: "Miễn Phí & Dễ Sử Dụng",
      description:
        "Không cần đăng ký cho tìm kiếm cơ bản. Phù hợp học sinh, sinh viên và người yêu sách.",
    },
  ],
};

export const booksFaq: Record<Lang, FaqItem[]> = {
  en: [
    {
      q: "How does the book search feature work?",
      a: "Enter any title, author, or ISBN and we’ll fetch accurate book data using the Google Books API.",
    },
    {
      q: "Do I need an account to search for books?",
      a: "No. You can search without logging in. Login unlocks bookmark and reading list features.",
    },
    {
      q: "Can I preview books before reading?",
      a: "Yes. Many books offer preview pages or provide a link to view additional details.",
    },
    {
      q: "Can I add books to a personal reading list?",
      a: "Yes. When logged in, you can save and organize books you want to read later.",
    },
    {
      q: "Is the book database up to date?",
      a: "Yes. Data is always fresh because it syncs directly from the Google Books platform.",
    },
    {
      q: "Can I download or read full books here?",
      a: "We do not host full book files. When available, we link to official reading sources.",
    },
    {
      q: "Is this service free?",
      a: "Yes. Book search and preview access are completely free to use.",
    },
  ],
  vi: [
    {
      q: "Tính năng tìm sách hoạt động thế nào?",
      a: "Chỉ cần nhập tiêu đề, tác giả hoặc ISBN và chúng tôi sẽ lấy dữ liệu sách chính xác từ Google Books API.",
    },
    {
      q: "Có cần tài khoản để tìm sách không?",
      a: "Không. Bạn có thể tìm mà không cần đăng nhập. Đăng nhập để mở khoá tính năng lưu sách và danh sách đọc.",
    },
    {
      q: "Có xem trước sách được không?",
      a: "Có. Nhiều đầu sách cung cấp trang xem trước hoặc liên kết để xem thêm chi tiết.",
    },
    {
      q: "Có thể thêm sách vào danh sách đọc cá nhân không?",
      a: "Có. Khi đăng nhập, bạn có thể lưu và sắp xếp sách muốn đọc sau.",
    },
    {
      q: "Dữ liệu sách có được cập nhật thường xuyên không?",
      a: "Có. Dữ liệu luôn mới vì đồng bộ trực tiếp từ nền tảng Google Books.",
    },
    {
      q: "Có tải hoặc đọc toàn bộ sách tại đây được không?",
      a: "Chúng tôi không lưu trữ file sách. Khi có, chúng tôi liên kết đến nguồn đọc chính thức.",
    },
    {
      q: "Dịch vụ này có miễn phí không?",
      a: "Có. Tìm kiếm sách và xem trước hoàn toàn miễn phí.",
    },
  ],
};
