import React from "react";
import { Link } from "react-router-dom";

export default function NavBar() {
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: "Orders", path: "/orders" },
    { name: "Blogs", path: "/blogs" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="hidden md:flex bg-gray-100 dark:bg-gray-800 shadow-sm sticky top-16 z-40 transition-colors duration-300">
      <div className="container mx-auto px-6 py-3 flex justify-center space-x-8">
        {navLinks.map((link, i) => (
          <Link
            key={i}
            to={link.path}
            className="relative text-gray-700 dark:text-gray-200 font-medium hover:text-yellow-500 transition-colors group"
          >
            {link.name}
            {/* underline effect */}
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-yellow-500 transition-all duration-500 group-hover:w-full"></span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
