import { Outlet } from "react-router-dom";
import { TopNav } from "./TopNav";

export const PublicLayout = () => {
  return (
    <div className="h-screen bg-bgui text-slate-900 flex flex-col">
      <TopNav />
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-5xl mx-auto p-4">
          <Outlet />
        </div>
      </main>
    </div>
  );
};
