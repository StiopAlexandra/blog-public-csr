import { http } from "./http";
import type {
  PaginatedResponse,
  PublicPost,
  PublicPostListItem,
} from "../lib/types";

export const getPublicPosts = async (page: number, limit: number) => {
  const { data } = await http.get<PaginatedResponse<PublicPostListItem>>(
    "/api/public/posts",
    { params: { page, limit } }
  );
  return data;
};

export const searchPublicPosts = async (
  q: string,
  page: number,
  limit: number
): Promise<PaginatedResponse<PublicPostListItem>> => {
  const { data } = await http.get("/api/public/posts/search", {
    params: { q, page, limit },
  });
  return data;
};

export const getPublicPostBySlug = async (slug: string) => {
  const { data } = await http.get<PublicPost>(`/api/public/posts/${slug}`);
  return data;
};
