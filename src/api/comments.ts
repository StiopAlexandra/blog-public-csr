import { http } from "./http";
import type { PaginatedResponse, PublicComment } from "../lib/types";

export const getPublicCommentsForPost = async (
  postId: string,
  page: number,
  limit: number
) => {
  const { data } = await http.get<PaginatedResponse<PublicComment>>(
    `/api/public/posts/${postId}/comments`,
    { params: { page, limit } }
  );
  return data;
};

export type CreateCommentInput = {
  authorName: string;
  authorEmail: string;
  content: string;
};

export const createPublicComment = async (
  postId: string,
  input: CreateCommentInput
) => {
  const { data } = await http.post<PublicComment>(
    `/api/public/posts/${postId}/comments`,
    input
  );
  return data;
};
