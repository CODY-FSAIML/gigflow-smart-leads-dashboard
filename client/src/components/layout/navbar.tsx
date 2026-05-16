import { useState } from "react";
import { UserRound } from "lucide-react";

import { useAuthStore } from "../../store/auth.store";
import Card from "../ui/card";

export interface NavbarProps {
  title?: string;
  subtitle?: string;
  actions?: React.ReactNode;
}

export default function Navbar({ title, subtitle, actions }: NavbarProps) {
  const { user } = useAuthStore();
  const [showUserMenu, setShowUserMenu] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-black/50 backdrop-blur-2xl">
      <div className="flex flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="flex items-center gap-3">
          <div>
            {title && (
              <h1 className="text-xl font-semibold text-white sm:text-2xl">
                {title}
              </h1>
            )}
            {subtitle && (
              <p className="mt-1 text-sm leading-5 text-white/45">{subtitle}</p>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between lg:justify-end">
          {actions && <div>{actions}</div>}

          <div className="relative">
            <button
              type="button"
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex w-full items-center gap-3 rounded-lg border border-white/10 bg-white/[0.045] px-3 py-2 text-left transition-colors hover:bg-white/[0.075] sm:w-auto"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.08] text-white">
                <UserRound className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-white">
                  {user?.name || user?.email}
                </p>
                <p className="text-xs capitalize text-white/40">{user?.role}</p>
              </div>
            </button>

            {showUserMenu && (
              <Card
                variant="glass"
                className="absolute right-0 top-full mt-2 w-56 p-3 animate-fade-up"
              >
                <p className="px-3 py-2 text-xs uppercase tracking-[0.2em] text-white/35">
                  Active account
                </p>
                <p className="truncate px-3 pb-2 text-sm text-white/75">
                  {user?.email}
                </p>
              </Card>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
