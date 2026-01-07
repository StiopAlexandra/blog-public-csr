import { Link } from "react-router-dom";

export const TopNav = () => {
  return (
    <header className="border-b border-grayui/20 bg-white relatve z-10">
      <div className="max-w-6xl mx-auto h-14 px-4 flex items-center justify-between">
        <Link to="/posts" className="flex items-center gap-2">
          <img src="/logo.svg" alt="Blog logo" className="h-6 w-auto" />
          <span className="font-semibold text-lg">Blog</span>
        </Link>
      </div>
    </header>
  );
};
