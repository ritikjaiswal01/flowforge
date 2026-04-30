import { BarChart3, Columns3, LogOut } from "lucide-react";
import { useEffect } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import BrandMark from "./BrandMark";
import { useAuth } from "../context/AuthContext";
import { useData } from "../context/DataContext";

const AppLayout = () => {
  const { user, logout } = useAuth();
  const { bootstrap, loading } = useData();
  const navigate = useNavigate();

  useEffect(() => {
    bootstrap();
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/auth");
  };

  return (
    <div className="min-h-screen bg-app text-ink">
      <header className="sticky top-0 z-20 border-b border-black/5 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <BrandMark />

          <nav className="hidden items-center rounded-lg bg-slate-100 p-1 md:flex">
            <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? "nav-link-active" : ""}`}>
              <BarChart3 size={16} />
              Dashboard
            </NavLink>
            <NavLink to="/board" className={({ isActive }) => `nav-link ${isActive ? "nav-link-active" : ""}`}>
              <Columns3 size={16} />
              Board
            </NavLink>
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden rounded-lg border border-black/5 bg-slate-50 px-3 py-2 text-right sm:block">
              <p className="text-sm font-semibold">{user?.name}</p>
              <p className="text-xs text-slate-500">{user?.role}</p>
            </div>
            <button className="icon-button" onClick={handleLogout} title="Log out" aria-label="Log out">
              <LogOut size={18} />
            </button>
          </div>
        </div>
        <nav className="flex border-t border-black/5 bg-white px-4 py-2 md:hidden">
          <NavLink to="/" className={({ isActive }) => `mobile-nav ${isActive ? "mobile-nav-active" : ""}`}>
            Dashboard
          </NavLink>
          <NavLink to="/board" className={({ isActive }) => `mobile-nav ${isActive ? "mobile-nav-active" : ""}`}>
            Board
          </NavLink>
        </nav>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {loading ? <LoadingState /> : <Outlet />}
      </main>

      <footer className="mx-auto max-w-7xl px-4 pb-6 text-xs font-medium text-slate-400 sm:px-6 lg:px-8">
        Built by Ritik Jaiswal
      </footer>
    </div>
  );
};

const LoadingState = () => (
  <div className="grid min-h-[60vh] place-items-center">
    <div className="rounded-lg bg-white px-6 py-5 text-center shadow-soft">
      <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-forge" />
      <p className="font-semibold">Loading FlowForge workspace</p>
      <p className="text-sm text-slate-500">Pulling projects, tasks, and intelligence signals.</p>
    </div>
  </div>
);

export default AppLayout;
