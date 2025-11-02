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
    Language?: string | null;
}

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
}

export interface PostsResponse {
  Data: Post[];
  totalPages: number;
  totalPosts: number;
}