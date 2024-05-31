import { useTranslations } from "next-intl";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

const menuItems = [
  { name: "HOME", path: "/" },
  { name: "SCIENCE", path: "/science" },
  { name: "RELIGION", path: "/religion" },
  { name: "MEDICINE_AND_PSYCHOLOGY", path: "/med-and-psy" },
  { name: "PRODUCTS", path: "/products" },
  { name: "CONTACT_US", path: "/contact-us" },
  { name: "ABOUT", path: "/about" },
];

const Header: React.FC = () => {
  const t = useTranslations("MENU_ITEMS");
  const router = useRouter();
  const [currentPath, setCurrentPath] = useState<string>(menuItems[0].path);

  useEffect(() => {
    if (router.isReady) {
      setCurrentPath(router.pathname);
    }
  }, [router.pathname, router.isReady]);

  return (
    <nav className="bg-defaultBackground shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-2 flex justify-center items-center">
        {/* <div className="text-lg font-bold">Logo</div> */}
        <ul className="flex space-x-4 flex-wrap justify-center font-bold text-base">
          {menuItems.map((item) => (
            <li key={item.path}>
              <a
                href={item.path}
                className={`text-text hover:text-gray-700 ${
                  currentPath === item.path ? "underline text-text" : ""
                }`}
              >
                {t(item.name)}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Header;
