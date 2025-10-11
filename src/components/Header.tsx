import Link from "next/link";
import { useEffect, useState } from "react";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";
import { FiMoon, FiSun } from "react-icons/fi";
import { useRouter } from "next/router";
import { useTheme } from "./ThemeProvider";

const navItems = [
  { label: "Origines", href: "/#origines", id: "origines" },
  { label: "Fondements", href: "/#fondements", id: "fondements" },
  { label: "Octaves", href: "/#octaves", id: "octaves" },
  { label: "Pratiques", href: "/#pratiques", id: "pratiques" },
  { label: "Figures", href: "/#figures", id: "figures" },
  { label: "Vision", href: "/#vision", id: "vision" },
  { label: "Héritage", href: "/#heritage", id: "heritage" },
];

const deepDiveLinks = [
  { label: "Octaves détaillées", href: "/octaves" },
  { label: "Rituels immersifs", href: "/pratiques" },
];

const Header = () => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  const [activeSection, setActiveSection] = useState<string>(navItems[0].id);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    if (router.pathname !== "/") {
      setActiveSection(navItems[0].id);
      return () => {
        observers.forEach((observer) => observer.disconnect());
      };
    }

    navItems.forEach((item) => {
      const element = document.getElementById(item.id);
      if (!element) {
        return;
      }

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(item.id);
            }
          });
        },
        {
          rootMargin: "-40% 0px -40% 0px",
          threshold: 0.2,
        },
      );

      observer.observe(element);
      observers.push(observer);
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, [router.pathname]);

  const handleNavClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        isScrolled
          ? isDark
            ? "border-white/10 bg-slate-950/80 backdrop-blur-xl"
            : "border-[rgba(173,186,255,0.4)] bg-[rgba(255,255,255,0.75)] backdrop-blur-xl"
          : isDark
            ? "border-white/10 bg-slate-950/40 backdrop-blur"
            : "border-[rgba(173,186,255,0.2)] bg-[rgba(255,255,255,0.65)] backdrop-blur"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className={`font-[family:var(--font-display)] text-2xl font-semibold transition-colors duration-300 ${
            isDark ? "text-emerald-300" : "text-[color:var(--oe-brand)]"
          }`}
        >
          Élévation Octale
        </Link>
        <nav className="hidden items-center gap-2 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                activeSection === item.id
                  ? isDark
                    ? "bg-emerald-500/10 text-emerald-300 shadow-[0_0_30px_rgba(16,185,129,0.25)]"
                    : "bg-[rgba(255,255,255,0.8)] text-[color:var(--oe-brand)] shadow-[0_0_25px_rgba(160,181,255,0.45)]"
                  : isDark
                    ? "text-slate-300 hover:text-emerald-200"
                    : "text-[color:var(--oe-text-secondary)] hover:text-[color:var(--oe-brand)]"
              }`}
            >
              {item.label}
            </Link>
          ))}
          {deepDiveLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                isDark
                  ? "text-emerald-200/80 hover:text-emerald-100"
                  : "text-[color:var(--oe-text-secondary)] hover:text-[color:var(--oe-brand)]"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <button
            type="button"
            onClick={toggleTheme}
            className={`ml-3 inline-flex h-10 w-10 items-center justify-center rounded-full border text-base transition-all duration-300 ${
              isDark
                ? "border-white/15 bg-black/20 text-emerald-200 hover:border-emerald-400 hover:text-emerald-200"
                : "border-[rgba(173,186,255,0.6)] bg-white/60 text-[color:var(--oe-brand)] hover:border-[rgba(120,149,255,0.8)]"
            }`}
            aria-label={isDark ? "Activer le thème clair" : "Activer le thème sombre"}
          >
            {isDark ? <FiSun /> : <FiMoon />}
          </button>
        </nav>
        <button
          type="button"
          className={`inline-flex items-center justify-center rounded-full border p-2 transition md:hidden ${
            isDark
              ? "border-white/10 text-slate-200 hover:border-emerald-400 hover:text-emerald-200"
              : "border-[rgba(173,186,255,0.6)] text-[color:var(--oe-text-primary)] hover:border-[rgba(120,149,255,0.8)] hover:text-[color:var(--oe-brand)]"
          }`}
          aria-label="Ouvrir le menu"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <HiOutlineX size={20} /> : <HiOutlineMenu size={22} />}
        </button>
      </div>
      {isMenuOpen ? (
        <div
          className={`border-t px-6 pb-6 pt-2 md:hidden ${
            isDark
              ? "border-white/10 bg-slate-950/95"
              : "border-[rgba(173,186,255,0.3)] bg-[rgba(255,255,255,0.92)]"
          }`}
        >
          <nav className="flex flex-col gap-3">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-4 py-3 text-base font-medium transition-colors duration-200 ${
                  activeSection === item.id
                    ? isDark
                      ? "bg-emerald-500/10 text-emerald-300"
                      : "bg-white text-[color:var(--oe-brand)]"
                    : isDark
                      ? "text-slate-200 hover:bg-white/5 hover:text-emerald-200"
                      : "text-[color:var(--oe-text-secondary)] hover:bg-white hover:text-[color:var(--oe-brand)]"
                }`}
                onClick={handleNavClick}
              >
                {item.label}
              </Link>
            ))}
            {deepDiveLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-4 py-3 text-base font-medium transition-colors duration-200 ${
                  isDark
                    ? "text-emerald-200/80 hover:text-emerald-100"
                    : "text-[color:var(--oe-text-secondary)] hover:text-[color:var(--oe-brand)]"
                }`}
                onClick={handleNavClick}
              >
                {item.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => {
                toggleTheme();
                handleNavClick();
              }}
              className={`mt-2 inline-flex items-center justify-center gap-3 rounded-xl border px-4 py-3 text-base font-medium transition-colors duration-200 ${
                isDark
                  ? "border-white/10 text-emerald-200 hover:border-emerald-400"
                  : "border-[rgba(173,186,255,0.5)] text-[color:var(--oe-brand)] hover:border-[rgba(120,149,255,0.7)]"
              }`}
            >
              {isDark ? <FiSun /> : <FiMoon />}
              {isDark ? "Thème clair" : "Thème sombre"}
            </button>
          </nav>
        </div>
      ) : null}
    </header>
  );
};

export default Header;
