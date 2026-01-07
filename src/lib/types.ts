export type PublicPostListItem = {
  id: string;
  title: string;
  slug: string;
  publishedAt: string | null;
  createdAt: string;
  coverImage?: { url: string; name: string } | null;
  author: { firstName: string; lastName: string };
};

export type PublicPost = {
  id: string;
  title: string;
  slug: string;
  content: string;
  publishedAt: string | null;
  createdAt: string;
  coverImage?: { url: string; name: string } | null;
  author: { firstName: string; lastName: string };
};

export type Pagination = {
  page: number;
  limit: number;
  total: number;
  pages: number;
};

export type PaginatedResponse<T> = {
  data: T[];
  pagination: Pagination;
};

export type PublicComment = {
  id: string;
  authorName: string;
  authorEmail: string;
  content: string;
  parent: string | null;
  createdAt: string;
  reply?: PublicComment;
};
