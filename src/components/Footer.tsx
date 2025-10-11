import Link from "next/link";
import { useMemo } from "react";
import { FaInstagram, FaSpotify, FaTwitter, FaYoutube } from "react-icons/fa";
import { useTranslations } from "use-intl";
import { useTheme } from "./ThemeProvider";

type FooterLink = {
  href: string;
  label: string;
};

const Footer = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const t = useTranslations("FOOTER");
  const headerT = useTranslations("HEADER");
  const footerLinks = useMemo(
    () => t.raw("LINKS") as FooterLink[],
    [t],
  );
  const social = t.raw("SOCIAL") as Record<string, string>;
  const currentYear = new Date().getFullYear();
  return (
    <footer
      className={`border-t transition-colors duration-700 ${
        isDark ? "border-white/10 bg-slate-950/80" : "border-[rgba(173,186,255,0.3)] bg-[rgba(255,255,255,0.9)]"
      }`}
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-3">
        <div>
          <p
            className={`font-[family:var(--font-display)] text-2xl transition-colors duration-300 ${
              isDark ? "text-emerald-300" : "text-[color:var(--oe-brand)]"
            }`}
          >
            {headerT("BRAND")}
          </p>
          <p
            className={`mt-4 text-sm transition-colors duration-300 ${
              isDark ? "text-slate-300" : "text-[color:var(--oe-text-secondary)]"
            }`}
          >
            {t("TAGLINE")}
          </p>
        </div>
        <div>
          <h3
            className={`text-sm font-semibold uppercase tracking-[0.3em] transition-colors duration-300 ${
              isDark ? "text-slate-400" : "text-[color:var(--oe-text-secondary)]"
            }`}
          >
            {t("EXPLORE_TITLE")}
          </h3>
          <nav className="mt-4 flex flex-col gap-2 text-sm">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`transition-colors duration-300 ${
                  isDark
                    ? "text-slate-300 hover:text-emerald-300"
                    : "text-[color:var(--oe-text-secondary)] hover:text-[color:var(--oe-brand)]"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div>
          <h3
            className={`text-sm font-semibold uppercase tracking-[0.3em] transition-colors duration-300 ${
              isDark ? "text-slate-400" : "text-[color:var(--oe-text-secondary)]"
            }`}
          >
            {t("JOIN_TITLE")}
          </h3>
          <p
            className={`mt-4 text-sm transition-colors duration-300 ${
              isDark ? "text-slate-300" : "text-[color:var(--oe-text-secondary)]"
            }`}
          >
            {t("CTA")}
          </p>
          <a
            href="mailto:contact@elevation-octale.org"
            className={`mt-4 inline-flex items-center gap-2 rounded-full border px-5 py-2 text-sm font-medium transition-colors duration-300 ${
              isDark
                ? "border-emerald-500/40 text-emerald-200 hover:border-emerald-400 hover:bg-emerald-500/10"
                : "border-[rgba(173,186,255,0.5)] text-[color:var(--oe-brand)] hover:border-[rgba(120,149,255,0.7)] hover:bg-white"
            }`}
          >
            {t("EMAIL")}
          </a>
          <div
            className={`mt-6 flex items-center gap-4 text-lg transition-colors duration-300 ${
              isDark ? "text-slate-300" : "text-[color:var(--oe-text-secondary)]"
            }`}
          >
            <a
              href="https://twitter.com"
              aria-label={social.TWITTER}
              className={`transition-colors duration-300 ${
                isDark ? "hover:text-emerald-300" : "hover:text-[color:var(--oe-brand)]"
              }`}
              target="_blank"
              rel="noreferrer"
            >
              <FaTwitter />
            </a>
            <a
              href="https://instagram.com"
              aria-label={social.INSTAGRAM}
              className={`transition-colors duration-300 ${
                isDark ? "hover:text-emerald-300" : "hover:text-[color:var(--oe-brand)]"
              }`}
              target="_blank"
              rel="noreferrer"
            >
              <FaInstagram />
            </a>
            <a
              href="https://youtube.com"
              aria-label={social.YOUTUBE}
              className={`transition-colors duration-300 ${
                isDark ? "hover:text-emerald-300" : "hover:text-[color:var(--oe-brand)]"
              }`}
              target="_blank"
              rel="noreferrer"
            >
              <FaYoutube />
            </a>
            <a
              href="https://spotify.com"
              aria-label={social.SPOTIFY}
              className={`transition-colors duration-300 ${
                isDark ? "hover:text-emerald-300" : "hover:text-[color:var(--oe-brand)]"
              }`}
              target="_blank"
              rel="noreferrer"
            >
              <FaSpotify />
            </a>
          </div>
        </div>
      </div>
      <div
        className={`border-t transition-colors duration-700 ${
          isDark ? "border-white/5 bg-black/20" : "border-[rgba(173,186,255,0.2)] bg-white/70"
        }`}
      >
        <div
          className={`mx-auto flex max-w-7xl flex-col gap-2 px-6 py-6 text-xs transition-colors duration-300 md:flex-row md:items-center md:justify-between ${
            isDark ? "text-slate-400" : "text-[color:var(--oe-text-secondary)]"
          }`}
        >
          <p>{t("COPY", { year: currentYear })}</p>
          <p>{t("MANTRA")}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
