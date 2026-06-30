import UserMenu from "@/components/layout/UserMenu/UserMenu";
import { Outlet } from "react-router-dom";

const AppLayout = () => {
  return (
    <div className="min-h-screen bg-app-bg text-app-text">
      <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-app-border bg-surface px-4 md:px-8">
        <h1 className="text-lg font-bold md:text-2xl">Início</h1>
        <UserMenu />
      </header>
      <main className="mx-auto w-full max-w-7xl p-4 md:p-8">
        <Outlet />
      </main>
    </div>
  );
};

export default AppLayout;
