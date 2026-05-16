 import { useNavigate } from "react-router-dom";import Button from "../components/ui/button";
import Card from "../components/ui/card";
 function welcomePage() {
    const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white overflow-hidden relative">
      {/* Background Glow */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-[-100px] left-[-100px] w-[400px] h-[400px] bg-white/10 blur-3xl rounded-full" />
        <div className="absolute bottom-[-120px] right-[-120px] w-[450px] h-[450px] bg-white/5 blur-3xl rounded-full" />
      </div>

      {/* Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />

      {/* Navbar */}
      <nav className="relative z-10 flex items-center justify-between px-10 py-8 border-b border-white/10 backdrop-blur-xl">
        <div>
          <h1 className="text-2xl font-bold tracking-[0.3em] uppercase">
            Smart Leads
          </h1>
          <p className="text-xs text-white/40 mt-1 tracking-[0.2em] uppercase">
            Minimal CRM Experience
          </p>
        </div>

        <Button onClick={() => navigate("/login")} variant="secondary" className="text-sm uppercase tracking-widest">
          Sign In
        </Button>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 flex flex-col items-center justify-center min-h-[85vh] px-6 text-center animate-in fade-in duration-1000">
        {/* Animated Orb */}
        <div className="relative mb-16 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <div className="w-44 h-44 rounded-full border border-white/20 bg-white/5 backdrop-blur-xl animate-pulse shadow-[0_0_120px_rgba(255,255,255,0.08)]" />

          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 rounded-full bg-white shadow-[0_0_60px_rgba(255,255,255,0.7)] animate-ping opacity-40" />
          </div>

          <div className="absolute inset-0 flex items-center justify-center text-black font-bold text-lg tracking-widest">
            by Ravi sankar
          </div>
        </div>

        {/* Heading */}
        <h1 className="text-6xl md:text-8xl font-black tracking-tight leading-none max-w-6xl animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-100">
          NEXT GEN
          <br />
          LEAD SYSTEM
        </h1>

        <p className="mt-8 text-white/50 max-w-2xl text-lg leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
          A Dynamic dashboard by Ravi sankar, designed to revolutionize lead management with real-time insights and seamless integration.
        </p>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-20 w-full max-w-6xl animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-300">
          {[
            {
              title: "Track",
              desc: "Monitor every lead interaction with intelligent analytics.",
              icon: "📊",
            },
            {
              title: "Filter",
              desc: "Lightning-fast search, sorting, and smart segmentation.",
              icon: "🔍",
            },
            {
              title: "Scale",
              desc: "Built for startups, agencies, and modern sales pipelines.",
              icon: "🚀",
            },
          ].map((item, index) => (
            <Card
              key={index}
              variant="glass"
              className="p-8 group hover:border-white/30 hover:-translate-y-2 hover:shadow-[0_0_80px_rgba(255,255,255,0.08)] transition-all duration-500"
            >
              <div className="text-4xl mb-4">{item.icon}</div>

              <div className="text-sm uppercase tracking-[0.3em] text-white/40 mb-4">
                Feature {String(index + 1).padStart(2, "0")}
              </div>

              <h3 className="text-3xl font-bold mb-4">{item.title}</h3>

              <p className="text-white/50 leading-relaxed">{item.desc}</p>
            </Card>
          ))}
        </div>

        {/* CTA Button - Centered */}
        <div className="mt-20 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-500">
          <Button
            onClick={() => navigate("/login")}
            variant="primary"
            size="lg"
            className="text-lg px-12 hover:shadow-[0_0_60px_rgba(255,255,255,0.35)]"
          >
            Open Dashboard
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 py-8 px-10 text-white/40 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="tracking-[0.2em] uppercase text-xs">
          Smart Leads Dashboard © 2026
        </p>

        <div className="flex gap-6 text-sm">
          <span className="hover:text-white transition-colors cursor-pointer">
            Analytics
          </span>
          <span className="hover:text-white transition-colors cursor-pointer">
            CRM
          </span>
          <span className="hover:text-white transition-colors cursor-pointer">
            by Ravi sankar
          </span>
        </div>
      </footer>
    </div>
  );
}
export default welcomePage;
