import Link from "next/link";
import { FaInstagram, FaSpotify, FaTwitter, FaYoutube } from "react-icons/fa";

const footerLinks = [
  { label: "Origines", href: "#origines" },
  { label: "Octaves", href: "#octaves" },
  { label: "Pratiques", href: "#pratiques" },
  { label: "Héritage", href: "#heritage" },
];

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-slate-950/80">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-3">
        <div>
          <p className="font-[family:var(--font-display)] text-2xl text-emerald-300">
            Élévation Octale
          </p>
          <p className="mt-4 text-sm text-slate-300">
            Une cosmologie sonore où la conscience, la science et la poésie vibratoire se rencontrent.
            Harmonise ton souffle avec la fréquence originelle du monde.
          </p>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">
            Explorer
          </h3>
          <nav className="mt-4 flex flex-col gap-2 text-sm">
            {footerLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-slate-300 transition hover:text-emerald-300">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">
            Rejoindre le cercle
          </h3>
          <p className="mt-4 text-sm text-slate-300">
            Contacte les Accordeurs pour une immersion dans les octaves de l&apos;être.
          </p>
          <a
            href="mailto:contact@elevation-octale.org"
            className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/40 px-5 py-2 text-sm font-medium text-emerald-200 transition hover:border-emerald-400 hover:bg-emerald-500/10"
          >
            contact@elevation-octale.org
          </a>
          <div className="mt-6 flex items-center gap-4 text-lg text-slate-300">
            <a
              href="https://twitter.com"
              aria-label="Twitter"
              className="transition hover:text-emerald-300"
              target="_blank"
              rel="noreferrer"
            >
              <FaTwitter />
            </a>
            <a
              href="https://instagram.com"
              aria-label="Instagram"
              className="transition hover:text-emerald-300"
              target="_blank"
              rel="noreferrer"
            >
              <FaInstagram />
            </a>
            <a
              href="https://youtube.com"
              aria-label="YouTube"
              className="transition hover:text-emerald-300"
              target="_blank"
              rel="noreferrer"
            >
              <FaYoutube />
            </a>
            <a
              href="https://spotify.com"
              aria-label="Spotify"
              className="transition hover:text-emerald-300"
              target="_blank"
              rel="noreferrer"
            >
              <FaSpotify />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/5 bg-black/20">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-6 text-xs text-slate-400 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Cercle Octal. Tous droits réservés.</p>
          <p>“Souviens-toi de ta fréquence.”</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
