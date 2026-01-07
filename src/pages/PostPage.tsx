import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import { getPublicPostBySlug } from "../api/posts";
import { createPublicComment, getPublicCommentsForPost } from "../api/comments";
import type { PublicComment, PublicPost } from "../lib/types";
import { formatDate } from "../utils/date";
import { useSearchParams } from "react-router-dom";

export const PostPage = () => {
  const { slug } = useParams<{ slug: string }>();

  const [searchParams] = useSearchParams();

  const fromPage = Math.max(1, Number(searchParams.get("fromPage") ?? 1));
  const q = searchParams.get("q");

  const [post, setPost] = useState<PublicPost | null>(null);
  const [loadingPost, setLoadingPost] = useState(true);
  const [errorPost, setErrorPost] = useState<string | null>(null);

  const [comments, setComments] = useState<PublicComment[]>([]);
  const [commentsPage, setCommentsPage] = useState(1);
  const commentsLimit = 3;
  const [commentsPages, setCommentsPages] = useState(1);
  const [loadingComments, setLoadingComments] = useState(false);

  // form
  const [authorName, setAuthorName] = useState("");
  const [authorEmail, setAuthorEmail] = useState("");
  const [content, setContent] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) return;

    let mounted = true;
    setLoadingPost(true);
    setErrorPost(null);

    getPublicPostBySlug(slug)
      .then((p) => {
        if (!mounted) return;
        setPost(p);
      })
      .catch((e) => {
        if (!mounted) return;
        setErrorPost(e?.message ?? "Failed to load post");
      })
      .finally(() => {
        if (!mounted) return;
        setLoadingPost(false);
      });

    return () => {
      mounted = false;
    };
  }, [slug]);

  const loadComments = async (postId: string, page: number) => {
    setLoadingComments(true);
    try {
      const res = await getPublicCommentsForPost(postId, page, commentsLimit);
      setComments(res.data);
      setCommentsPages(res.pagination.pages);
    } finally {
      setLoadingComments(false);
    }
  };

  useEffect(() => {
    if (!post?.id) return;
    loadComments(post.id, commentsPage);
  }, [post?.id, commentsPage]);

  const canSubmit = useMemo(() => {
    return (
      authorName.trim().length >= 2 &&
      authorEmail.trim().includes("@") &&
      content.trim().length >= 1 &&
      !submitting
    );
  }, [authorName, authorEmail, content, submitting]);

  const handleSubmit = async () => {
    if (!post) return;
    setFormError(null);

    // validare simplă (claritate pt comisie)
    if (authorName.trim().length < 2) return setFormError("Name is too short");
    if (!authorEmail.trim().includes("@")) return setFormError("Invalid email");
    if (!content.trim()) return setFormError("Comment cannot be empty");

    setSubmitting(true);
    try {
      await createPublicComment(post.id, {
        authorName: authorName.trim(),
        authorEmail: authorEmail.trim(),
        content: content.trim(),
      });

      setAuthorEmail("");
      setAuthorName("");
      setContent("");
      setCommentsPage(1);
      await loadComments(post.id, 1);
    } catch (e: unknown) {
      if (e instanceof Error) {
        setFormError(e.message);
      } else {
        setFormError("Failed to add comment");
      }
    } finally {
      setSubmitting(false);
    }
  };

  useEffect(() => {
    document.title = post ? `${post.title}` : "Blog Post";

    const meta = document.querySelector('meta[name="description"]');
    if (meta && post) {
      meta.setAttribute("content", post.content.slice(0, 150));
    }
  }, [post]);

  if (loadingPost) {
    return <div className="py-10 text-center text-grayui">Loading post...</div>;
  }

  if (errorPost || !post) {
    return (
      <div className="py-10 text-center">
        <p className="text-red-600">{errorPost ?? "Post not found"}</p>
        <Link
          to={`/posts?page=${fromPage}${q ? `&q=${q}` : ""}`}
          className="text-accent underline"
        >
          Back to posts
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <Link
        to={`/posts?page=${fromPage}${q ? `&q=${q}` : ""}`}
        title="Back to posts"
        className="text-lg text-accent rounded-md border bg-white px-2 pb-1 hover:bg-gray-50 w-fit"
      >
        ←
      </Link>
      <h1 className="text-3xl font-bold text-center">{post.title}</h1>

      <article className="rounded-xl border border-grayui/20 bg-white p-6">
        <p className="text-sm text-grayui text-right">
          {formatDate(post.publishedAt)} • {post.author.firstName}{" "}
          {post.author.lastName}
        </p>
        {/* content */}
        <div className="prose max-w-none mt-6">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {post.content}
          </ReactMarkdown>
        </div>
      </article>

      {/* comments */}
      <section className="rounded-xl border border-grayui/20 bg-white p-6">
        <h2 className="text-lg font-semibold">Comments</h2>

        <div className="mt-4 grid gap-3">
          <input
            className="w-full rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent/50"
            placeholder="Your name"
            value={authorName}
            onChange={(e) => setAuthorName(e.target.value)}
          />
          <input
            className="w-full rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent/50"
            placeholder="Your email"
            value={authorEmail}
            onChange={(e) => setAuthorEmail(e.target.value)}
          />
          <textarea
            className="w-full rounded-md border px-3 py-2 text-sm min-h-[110px] focus:outline-none focus:ring-2 focus:ring-accent/50"
            placeholder="Write a comment..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
          {formError && <p className="text-sm text-red-600">{formError}</p>}
          <button
            onClick={handleSubmit}
            disabled={!canSubmit}
            className="w-fit rounded-md bg-accent px-4 py-2 text-white text-sm disabled:opacity-50"
          >
            {submitting ? "Submitting..." : "Submit comment"}
          </button>
        </div>

        <div className="mt-6">
          {loadingComments ? (
            <div className="py-6 text-center text-grayui">
              Loading comments...
            </div>
          ) : comments.length === 0 ? (
            <div className="py-6 text-center text-grayui">No comments yet.</div>
          ) : (
            <div className="grid gap-4">
              {comments.map((c) => (
                <div
                  key={c.id}
                  className="rounded-lg border border-grayui/20 p-4"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-medium">{c.authorName}</p>
                    </div>
                    <p className="text-xs text-grayui">
                      {formatDate(c.createdAt)}
                    </p>
                  </div>
                  <p className="mt-3 text-sm whitespace-pre-wrap">
                    {c.content}
                  </p>

                  {c.reply ? (
                    <div className="mt-4 pl-4 border-l border-grayui/20 grid gap-3">
                      <div key={c.reply.id} className="rounded-md bg-bgui p-3">
                        <div className="flex items-center justify-between gap-4">
                          <div>
                            <p className="text-sm font-medium">
                              {c.reply.authorName}
                            </p>
                          </div>
                          <p className="text-xs text-grayui">
                            {formatDate(c.reply.createdAt)}
                          </p>
                        </div>
                        <p className="mt-1 text-sm whitespace-pre-wrap">
                          {c.reply.content}
                        </p>
                      </div>
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          )}

          {commentsPages > 1 && (
            <div className="mt-6 flex items-center justify-center gap-3">
              <button
                className="px-3 py-1 rounded border disabled:opacity-40 hover:bg-grayui/10"
                disabled={commentsPage <= 1 || loadingComments}
                onClick={() => setCommentsPage((v) => Math.max(1, v - 1))}
              >
                Prev
              </button>
              <span className="text-sm text-grayui">
                Page {commentsPage} of {commentsPages}
              </span>
              <button
                className="px-3 py-1 rounded border disabled:opacity-40 hover:bg-grayui/10"
                disabled={commentsPage >= commentsPages || loadingComments}
                onClick={() =>
                  setCommentsPage((v) => Math.min(commentsPages, v + 1))
                }
              >
                Next
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
