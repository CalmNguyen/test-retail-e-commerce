import { Lang } from "../lib/meta-i18n";

export interface BlogViewModel {
    Id: number;
    Slug: string;
    Title: string;
    Summary?: string | null;
    Content?: string | null;
    Thumbnail?: string | null;
    Date?: string | null;
    ReadTime: string;
    CreatedBy?: number | null;
    Avatar?: string | null;
    CreatedByName?: string | null;
    MetaDescription?: string | null;
    MetaTitle?: string | null;
    Tags?: string | null;
    LikeCount?: number | 0;
    DislikeCount?: number | 0;
    ViewCount?: number | 0;
    FaqsJson?: string | null;
    Language: Lang;
    Group?: BlogGroup | null; // <-- thêm Group vào đây
}
export type BlogCounterpart = {
  Language: Lang;
  Slug: string;
  Title: string;
};

export type BlogAlternates = Partial<Record<Lang, string>>; // { en?: string; vi?: string }

export type BlogGroup = {
  ParentBlogId: number;
  Alternates: BlogAlternates;        // ví dụ: { en: "/en/blogs/...", vi: "/vi/blogs/..." }
  HasTranslation: boolean;
  Counterpart?: BlogCounterpart | null;
};
export interface Post {
  Id: number;
  Slug: string;
  Title: string;
  Summary: string;
  Content: string;
  Thumbnail: string;
  ReadTime: string;
  MetaTitle: string;
  MetaDescription: string;
  Tags: string;
  Status: number;
  IsActive: boolean | true;
  FaqsJson?: string;
  Language: string;
  ParentBlogId: number | 0,
  Group? : any
}

export interface PostsResponse {
  Data: Post[];
  totalPages: number;
  totalPosts: number;
}