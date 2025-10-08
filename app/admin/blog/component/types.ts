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
  Status: boolean | true;
  IsActive: boolean | true;
}

// export interface PostFormData {
//   id: number | 0;
//   slug: string;
//   title: string;
//   summary: string;
//   content: string;
//   thumbnail: string;
//   readTime: string;
//   metaTitle: string;
//   metaDescription: string;
//   tags: string;
//   status: number | 1;
// }

export interface PostsResponse {
  Data: Post[];
  totalPages: number;
  totalPosts: number;
}
