import { useRouter } from "next/router";

const Header: React.FC = () => {
  const router = useRouter();
  const currentPath = router.pathname;

  const menuItems = [
    { name: "Home", path: "/" },
    { name: "Religion", path: "/religion" },
    { name: "Science", path: "/science" },
    { name: "Products", path: "/products" },
    { name: "Contact-us", path: "/contact-us" },
    { name: "About", path: "/about" },
  ];

  return (
    <nav className="bg-defaultBackground shadow-md">
      <div className="container mx-auto px-4 py-2 flex justify-center items-center">
        {/* <div className="text-lg font-bold">Logo</div> */}
        <ul className="flex space-x-4 flex-wrap justify-center font-bold text-base">
          {menuItems.map((item) => (
            <li key={item.path}>
              <a
                href={item.path}
                className={`text-button hover:text-gray-700 ${
                  currentPath === item.path ? "underline text-gray-900" : ""
                }`}
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Header;
