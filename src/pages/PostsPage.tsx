import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getPublicPosts, searchPublicPosts } from "../api/posts";
import type { PublicPostListItem } from "../lib/types";
import { formatDate } from "../utils/date";
import { useSearchParams } from "react-router-dom";

export const PostsPage = () => {
  //const [page, setPage] = useState(1);
  const limit = 9;

  const [items, setItems] = useState<PublicPostListItem[]>([]);
  const [pages, setPages] = useState(1);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [searchParams, setSearchParams] = useSearchParams();

  const page = Math.max(1, Number(searchParams.get("page") ?? 1));
  const search = searchParams.get("q") ?? undefined;
  const [searchInput, setSearchInput] = useState(search ?? "");

  const goToPage = (nextPage: number) => {
    setSearchParams((prev) => {
      const params = new URLSearchParams(prev);
      params.set("page", String(nextPage));
      if (search) params.set("q", search);
      return params;
    });
  };

  useEffect(() => {
    let mounted = true;

    const request = search
      ? searchPublicPosts(search, page, limit)
      : getPublicPosts(page, limit);

    request
      .then((res) => {
        if (!mounted) return;
        setItems(res.data);
        setPages(res.pagination.pages);
        setError(null);
      })
      .catch((e) => {
        if (!mounted) return;
        setError(e?.message ?? "Failed to load posts");
      })
      .finally(() => {
        if (!mounted) return;
        setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [page, search]);

  useEffect(() => {
    document.title = "Blog Posts";
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page, search]);

  const submitSearch = () => {
    setSearchParams((prev) => {
      const params = new URLSearchParams(prev);
      params.set("q", searchInput.trim());
      params.set("page", "1");
      return params;
    });
  };

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-3xl font-bold">Posts</h1>

      {/* Search */}
      <div className="relative">
        <input
          placeholder="Search posts"
          className="
            w-full border border-grayui/30 rounded-md
            px-3 py-2 text-sm
            focus:outline-none focus:ring-2 focus:ring-accent/50
          "
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && submitSearch()}
        />
      </div>

      {loading ? (
        <div className="py-10 text-center text-grayui">Loading posts...</div>
      ) : error ? (
        <div className="py-10 text-center text-red-600">{error}</div>
      ) : items.length === 0 ? (
        <div className="py-10 text-center text-grayui">No posts found.</div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((p) => (
            <Link
              key={p.id}
              to={`/posts/${p.slug}?fromPage=${page}${
                search ? `&q=${search}` : ""
              }`}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-grayui/20 bg-white transition hover:shadow-md"
            >
              {/* Image */}
              {p.coverImage?.url ? (
                <img
                  src={p.coverImage.url}
                  alt={p.coverImage.name ?? "Cover"}
                  className="h-48 w-full object-cover"
                  loading="lazy"
                />
              ) : (
                <div className="h-48 w-full bg-gray-100" />
              )}

              {/* Content */}
              <div className="flex flex-1 flex-col p-4">
                {/* Meta */}
                <div className="mb-2 flex items-center justify-between text-xs text-grayui">
                  <span>{formatDate(p.publishedAt)}</span>
                  <span>
                    {p.author.firstName} {p.author.lastName}
                  </span>
                </div>

                {/* Title */}
                <h2 className="text-lg font-semibold leading-snug">
                  {p.title}
                </h2>
              </div>
            </Link>
          ))}
        </div>
      )}

      {!loading && !error && pages > 1 && (
        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            onClick={() => goToPage(page - 1)}
            disabled={page <= 1}
            className="px-3 py-1 rounded border disabled:opacity-40 hover:bg-grayui/10"
          >
            Prev
          </button>

          <span className="text-sm text-grayui">
            Page {page} of {pages}
          </span>

          <button
            onClick={() => goToPage(page + 1)}
            disabled={page >= pages}
            className="px-3 py-1 rounded border disabled:opacity-40 hover:bg-grayui/10"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};
