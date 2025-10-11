import type { ReactNode } from "react";
import { useTheme } from "./ThemeProvider";
import Footer from "./Footer";
import Header from "./Header";

interface LayoutProps {
  children: ReactNode;
}

export default function GlobalLayout({ children }: LayoutProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div
      className={`relative min-h-screen transition-colors duration-700 ${
        isDark ? "bg-slate-950 text-slate-100" : "bg-[var(--oe-sky)] text-[color:var(--oe-text-primary)]"
      }`}
    >
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div
          className={`absolute -left-20 top-[-10rem] h-[32rem] w-[32rem] rounded-full blur-3xl transition-all duration-1000 ${
            isDark
              ? "bg-emerald-500/20 animate-pulse-wave"
              : "bg-[radial-gradient(circle,_rgba(255,200,200,0.45),_rgba(255,255,255,0))] animate-eight-loop"
          }`}
        />
        <div
          className={`absolute bottom-[-12rem] right-[-10rem] h-[28rem] w-[28rem] rounded-full blur-3xl transition-all duration-1000 ${
            isDark
              ? "bg-cyan-500/10 animate-float-slow"
              : "bg-[radial-gradient(circle,_rgba(202,219,255,0.6),_rgba(255,255,255,0))] animate-float-slow"
          }`}
        />
        <div
          className={`absolute left-1/2 top-1/2 h-[42rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full border transition-colors duration-1000 ${
            isDark ? "border-emerald-500/20" : "border-[rgba(120,149,255,0.25)]"
          }`}
        />
      </div>
      <Header />
      <main className="relative">{children}</main>
      <Footer />
    </div>
  );
}
