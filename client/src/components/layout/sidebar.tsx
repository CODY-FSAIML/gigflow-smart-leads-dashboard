import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { BarChart3, ChevronLeft, ChevronRight, LogOut, Settings, Users } from "lucide-react";

import { useAuthStore } from "../../store/auth.store";
import Button from "../ui/button";

interface NavLink {
  label: string;
  icon: React.ReactNode;
  path: string;
  adminOnly?: boolean;
}

const navLinks: NavLink[] = [
  { label: "Dashboard", icon: <BarChart3 className="h-4 w-4" />, path: "/dashboard" },
  { label: "Leads", icon: <Users className="h-4 w-4" />, path: "/dashboard" },
  {
    label: "Settings",
    icon: <Settings className="h-4 w-4" />,
    path: "/settings",
    adminOnly: true,
  },
];

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout, user } = useAuthStore();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const visibleLinks = navLinks.filter(
    (link) => !link.adminOnly || user?.role === "admin"
  );

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <>
      <aside
        className={`fixed inset-y-0 left-0 z-50 hidden h-screen flex-col border-r border-white/10 bg-black/55 backdrop-blur-2xl transition-all duration-300 lg:flex ${
          sidebarOpen ? "w-64" : "w-20"
        }`}
      >
        <div className="border-b border-white/10 p-4">
          <div className="flex items-center justify-between gap-3">
            <div className={`min-w-0 ${!sidebarOpen ? "hidden" : ""}`}>
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full border border-white bg-white" />
                <h1 className="truncate text-base font-semibold text-white">
                  Smart Leads
                </h1>
              </div>
              <p className="mt-1 text-xs uppercase tracking-[0.22em] text-white/35">
                CRM OS
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="icon-button"
              aria-label={sidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
            >
              {sidebarOpen ? (
                <ChevronLeft className="h-4 w-4" />
              ) : (
                <ChevronRight className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        <nav className="flex-1 space-y-2 p-3">
          {visibleLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <button
                key={link.label}
                onClick={() => navigate(link.path)}
                className={`flex h-11 w-full items-center gap-3 rounded-lg border px-3 text-sm transition-all duration-200 ${
                  isActive
                    ? "border-white/20 bg-white/12 text-white"
                    : "border-transparent text-white/55 hover:border-white/10 hover:bg-white/[0.06] hover:text-white"
                } ${sidebarOpen ? "justify-start" : "justify-center"}`}
              >
                {link.icon}
                {sidebarOpen && <span className="font-medium">{link.label}</span>}
              </button>
            );
          })}
        </nav>

        <div className="space-y-3 border-t border-white/10 p-3">
          {sidebarOpen && (
            <div className="rounded-lg border border-white/10 bg-white/[0.045] p-3">
              <p className="text-xs uppercase tracking-[0.2em] text-white/35">
                Session
              </p>
              <p className="mt-2 truncate text-sm font-medium text-white">
                {user?.name || user?.email}
              </p>
              <p className="mt-1 text-xs capitalize text-white/45">
                {user?.role} account
              </p>
            </div>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={handleLogout}
            className="w-full"
            title="Logout"
          >
            <LogOut className="h-4 w-4" />
            {sidebarOpen && "Logout"}
          </Button>
        </div>
      </aside>

      <nav className="fixed inset-x-3 bottom-3 z-50 flex items-center justify-around rounded-lg border border-white/10 bg-black/70 p-2 backdrop-blur-2xl lg:hidden">
        {visibleLinks.slice(0, 3).map((link) => {
          const isActive = location.pathname === link.path;
          return (
            <button
              key={link.label}
              type="button"
              onClick={() => navigate(link.path)}
              className={`flex min-w-16 flex-col items-center gap-1 rounded-lg border px-3 py-2 text-[11px] transition-colors ${
                isActive
                  ? "border-white/20 bg-white/12 text-white"
                  : "border-transparent text-white/50"
              }`}
            >
              {link.icon}
              <span>{link.label}</span>
            </button>
          );
        })}
        <button
          type="button"
          onClick={handleLogout}
          className="flex min-w-16 flex-col items-center gap-1 rounded-lg border border-transparent px-3 py-2 text-[11px] text-white/50"
        >
          <LogOut className="h-4 w-4" />
          <span>Logout</span>
        </button>
      </nav>
    </>
  );
}
