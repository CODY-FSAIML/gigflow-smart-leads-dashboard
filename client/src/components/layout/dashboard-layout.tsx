import Sidebar from "./sidebar";
import Navbar, { type NavbarProps } from "./navbar";

interface DashboardLayoutProps extends Partial<NavbarProps> {
  children: React.ReactNode;
}

export default function DashboardLayout({
  children,
  title,
  subtitle,
  actions,
}: DashboardLayoutProps) {
  return (
    <div className="min-h-screen overflow-hidden bg-[#050505] text-white">
      <div className="fixed inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:48px_48px]" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_76%_8%,rgba(255,255,255,0.13),transparent_28%),radial-gradient(circle_at_10%_92%,rgba(255,255,255,0.08),transparent_24%)]" />

      <Sidebar />

      <div className="relative z-10 flex min-h-screen flex-col lg:pl-64">
        <Navbar title={title} subtitle={subtitle} actions={actions} />
        <main className="flex-1 overflow-auto">
          <div className="mx-auto w-full max-w-7xl px-4 pb-28 pt-6 sm:px-6 lg:px-8 lg:pb-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
