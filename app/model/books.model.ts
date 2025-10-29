export type BookItem = {
  Id: string;
  Title: string;
  Authors: string[];
  Thumbnail?: string | null;
  Language?: string | null;
  InfoLink?: string | null;
  Description?: string | null;
  PageCount?: number | null;

  // ✅ Bổ sung thêm
  Categories?: string[] | null;

  // Dữ liệu từ accessInfo nếu có
  EpubAvailable?: boolean | null;
  PdfAvailable?: boolean | null;
  IsEbook?: boolean | null;

  Saleability?: string | null;

  // Cho phép TTS hay không (từ rights/info)
  TtsAllowed?: boolean | null;

  // full/partial/sample/preview/no_pages
  Viewability?: string | null;
  BuyLink?: string | null;
  PreviewLink?: string | null;
};

export type BooksSearchResponse = {
  TotalItems: number;
  Page: number;
  PageSize: number;
  Items: BookItem[];
};
