export interface Post {
  id: string;
  slug: string;
  title: string;
  summary: string;
  thumbnail: string;
  readTime: string;
  metaTitle: string;
  metaDescription: string;
  tags: string;
  status: 'draft' | 'published' | 'archived';
}

export interface PostFormData {
  slug: string;
  title: string;
  summary: string;
  thumbnail: string;
  readTime: string;
  metaTitle: string;
  metaDescription: string;
  tags: string;
  status: 'draft' | 'published' | 'archived';
}

export interface PostsResponse {
  Data: Post[];
  totalPages: number;
  totalPosts: number;
}
