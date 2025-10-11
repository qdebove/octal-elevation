import Link from "next/link";
import { useEffect, useState } from "react";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";

const navItems = [
  { label: "Origines", href: "#origines", id: "origines" },
  { label: "Fondements", href: "#fondements", id: "fondements" },
  { label: "Octaves", href: "#octaves", id: "octaves" },
  { label: "Pratiques", href: "#pratiques", id: "pratiques" },
  { label: "Figures", href: "#figures", id: "figures" },
  { label: "Vision", href: "#vision", id: "vision" },
  { label: "Héritage", href: "#heritage", id: "heritage" },
];

const Header = () => {
  const [activeSection, setActiveSection] = useState<string>(navItems[0].id);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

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
  }, []);

  const handleNavClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 border-b border-white/10 transition-all duration-300 ${
        isScrolled ? "bg-slate-950/80 backdrop-blur-xl" : "bg-slate-950/40 backdrop-blur"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="font-[family:var(--font-display)] text-2xl font-semibold text-emerald-300">
          Élévation Octale
        </Link>
        <nav className="hidden items-center gap-2 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                activeSection === item.id
                  ? "bg-emerald-500/10 text-emerald-300 shadow-[0_0_30px_rgba(16,185,129,0.25)]"
                  : "text-slate-300 hover:text-emerald-200"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-full border border-white/10 p-2 text-slate-200 transition hover:border-emerald-400 hover:text-emerald-200 md:hidden"
          aria-label="Ouvrir le menu"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <HiOutlineX size={20} /> : <HiOutlineMenu size={22} />}
        </button>
      </div>
      {isMenuOpen ? (
        <div className="border-t border-white/10 bg-slate-950/95 px-6 pb-6 pt-2 md:hidden">
          <nav className="flex flex-col gap-3">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-4 py-3 text-base font-medium transition-colors duration-200 ${
                  activeSection === item.id
                    ? "bg-emerald-500/10 text-emerald-300"
                    : "text-slate-200 hover:bg-white/5 hover:text-emerald-200"
                }`}
                onClick={handleNavClick}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
};

export default Header;
