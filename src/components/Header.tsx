import { useTranslations } from "next-intl";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

const menuItems = [
  { name: "HOME", path: "/" },
  { name: "ABOUT", path: "/about" },
  { name: "HOW_IT_WORKS", path: "/science" },
  { name: "BENEFITS", path: "/religion" },
  { name: "TESTIMONIALS", path: "/med-and-psy" },
  { name: "GET_STARTED", path: "/products" },
];

const Header: React.FC = () => {
  const t = useTranslations("MENU_ITEMS");
  const router = useRouter();
  const [currentPath, setCurrentPath] = useState<string>(menuItems[0].path);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [opacity, setOpacity] = useState(0);

  const handleScroll = () => {
    const scrollTop = window.scrollY;
    const newOpacity = Math.min(scrollTop / 200, 1);
    setOpacity(newOpacity);
  };

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  useEffect(() => {
    if (router.isReady) {
      setCurrentPath(router.pathname);
    }
  }, [router.pathname, router.isReady]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header className="py-6 shadow-md sticky top-0 z-50 flex flex-row justify-center">
      <div
        className="absolute left-0 right-0 top-0 bottom-0 bg-tertiary-50 transition-opacity duration-300 z-0"
        style={{ opacity }}
      ></div>
      <nav className="container flex justify-between md:justify-around items-center px-4 relative z-10">
        <div className="text-2xl font-cormorant text-title">{t("TITLE")}</div>
        <ul className="space-x-4 text-subTitle hidden md:flex">
          {menuItems.map((item) => (
            <li key={item.path}>
              <Link
                href={item.path}
                className={`hover:underline ${
                  currentPath === item.path ? "underline" : ""
                }`}
              >
                {t(item.name)}
              </Link>
            </li>
          ))}
        </ul>
        <div className="md:hidden z-50">
          <button
            onClick={toggleMenu}
            className="text-title focus:outline-none"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}
              ></path>
            </svg>
          </button>
        </div>
      </nav>
      <div
        className={`absolute left-0 right-0 md:hidden bg-secondBackground px-4 pt-4 pb-6 transform transition-transform duration-300 z-10 ${
          isOpen ? "translate-y-0" : "-top-10 -translate-y-full"
        }`}
      >
        <ul className="flex flex-col space-y-4 text-subTitle">
          {menuItems.map((item) => (
            <li key={item.path}>
              <Link
                href={item.path}
                className={`block hover:underline ${
                  currentPath === item.path ? "underline" : ""
                }`}
                onClick={() => setIsOpen(false)}
              >
                {t(item.name)}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
};

export default Header;
