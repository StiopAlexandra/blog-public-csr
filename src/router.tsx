import { createBrowserRouter, Navigate } from "react-router-dom";
import { PublicLayout } from "./components/layout/PublicLayout";
import { PostsPage } from "./pages/PostsPage";
import { PostPage } from "./pages/PostPage";

export const router = createBrowserRouter([
  { path: "/", element: <Navigate to="/posts" replace /> },
  {
    element: <PublicLayout />,
    children: [
      { path: "/posts", element: <PostsPage /> },
      { path: "/posts/:slug", element: <PostPage /> },
    ],
  },
]);
